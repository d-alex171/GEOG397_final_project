const STREAMLIT_URL = "https://geog397finalproject-mwubzbx42utpzdswotrsya.streamlit.app/";


export default function Shrumbers() {
  return (
    <>
      <h1>Shrumbers (Shrub Numbers)</h1>

      <iframe
        src={`${STREAMLIT_URL}/?${new URLSearchParams({ embed: "true", name: "shrumbers"})}`}
        title="Streamlit dashboard"
        style={{ width: "100%", height: 600, border: 0, marginTop: 16 }}
      />

      <p>
        This dataset compares mean thaw depth againt the mean canopy area of the shrubs at the site. As shown on the graph, greater leaf area correlates with greater thaw depth.
        <br></br>
        Data used from:
        Ruby An, Helen Brush, Ariana Di Landro, William Aepli, Rio Baran, Hannah Floyd, Erik Luijendijk, & Jonathan Levine. (2026). Arctic shrub leaf trait, phenology, and growth measurements from a multi-factor climate change experiment on the North Slope of Alaska (2023-2025). Arctic Data Center. doi:10.18739/A26Q1SK37.
      </p>


    </>
    );
  }