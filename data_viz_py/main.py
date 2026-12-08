import streamlit as st

name = st.query_params.get("name", "there")

st.subheader(f"Hello, {name}!")

points = st.slider("Number of points", 5, 100, 20)
st.line_chart([i**2 for i in range(points)])