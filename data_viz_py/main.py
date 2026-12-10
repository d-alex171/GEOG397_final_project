import streamlit as st
import polars as pl
import matplotlib.pyplot as plt
from pathlib import Path
import os

@st.cache_data
def load(file):
    DATA_PATH = Path(__file__).resolve().parent.parent / "data" / file
    df = pl.read_csv(DATA_PATH, infer_schema_length=10000)
    return df

def plot_thaw_depth(): 
    thaw_depth_df = load("plot_thawdepth_2023-2025_cleaner.csv")
    canopy_df = load("shrub_canopyarea_2025.csv")

    canopy_df = canopy_df.filter(~(pl.col("canopy_area_2025") == "NA")).with_columns(pl.col("canopy_area_2025").cast(pl.Float64))    
    canopy_df = (canopy_df.group_by("Site", "Block.Plot", "Treatment")
                 .agg(pl.col("canopy_area_2025").mean().alias("mean_canopy_area"))
                )

    df = thaw_depth_df.join(
        canopy_df.select(["Site", "Block.Plot", "Treatment", "mean_canopy_area"]),
        on=["Site", "Block.Plot", "Treatment"],
        how="left"
    )
    

    st.sidebar.header("Filters")
    sites = sorted(df["Site"].unique().to_list())
    treatments = sorted(df["Treatment"].unique().to_list())

    selected_sites = st.sidebar.multiselect("Site", sites, default=sites)
    selected_treatments = st.sidebar.multiselect("Treatment", treatments, default=treatments)

    filtered = df.filter(
        pl.col("Site").is_in(selected_sites) & pl.col("Treatment").is_in(selected_treatments)
    )

    if filtered.is_empty():
        st.warning("No data for the selected filters.")
        st.stop()


    summary = (
        filtered.group_by("Treatment", "mean_canopy_area")
        .agg(
            pl.col("thaw_depth").mean().alias("mean_depth"),
            pl.col("thaw_depth").std().alias("sd_depth"),
            pl.len().alias("n"),
        )
        .sort("Treatment", "mean_canopy_area")
    )

    st.scatter_chart(
        summary,
        x="mean_canopy_area",
        y="mean_depth",
        color="Treatment",
        x_label="mean_canopy_area",
        y_label="Mean thaw depth (cm)",
    )

    st.text("Treatment Key:\n" \
    "- C - Control\n" \
    "- S - Warning\n" \
    "- S - Snow Removal\n" \
    "- N - Nitrogen Addition")


name = st.query_params.get("name", "there")

st.write("Script:", Path(__file__).resolve())
st.write("Working dir:", os.getcwd())
st.write("Repo root contents:", sorted(os.listdir(Path(__file__).resolve().parent.parent)))
st.write("Data folder contents:", sorted(os.listdir(Path(__file__).resolve().parent.parent / "data")))
if name == "shrumbers":
    plot_thaw_depth()
else:
    st.warning("beep boop")
