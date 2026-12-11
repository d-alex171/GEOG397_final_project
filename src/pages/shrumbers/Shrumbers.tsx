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
        An’s experiment aimed to recreate the effects of climate warming conditions on shrub growth as a randomized controlled trial (RCT) with three treatments–snow removal, warming, and addition of nitrogen–and their interactions. 
        <br></br><br></br>
        This dataset compares mean thaw depth against the mean canopy area of the shrubs at the sites. We expect the treatments to increase mean thaw depth at the treated sites, as climate warming contributes to thaw and these treatments are meant to replicate intense climate warming. We anticipate that deeper mean thaw depth in the treated sites will be associated with greater mean canopy area of the shrubs. Shrubs typically prefer warmer soils which make nutrient uptake and rooting easier, but they may also contribute to thawing through their feedback loop contributions.
        <br></br><br></br>
        Interestingly, we find that the treatments don’t appear to be more strongly associated with mean thaw depth compared to the control group. However, the treated areas are, in general, associated with greater canopy growth in the treated shrubs. The relationship appeared more dramatic in the Northern Shruburbia site. This is in line with the existing research on shrubification – warmer air, less snow coverage, and added nitrogen are associated with increased plant sizes (Anderson et al., 2024; Bokhorst et al., 2018; Rixen et al., 2022). Greater canopy areas mean Arctic greening and respiration, which can contribute to global feedback loops factoring into climate change. 
        <br></br><br></br>
        Data used from:
        Ruby An, Helen Brush, Ariana Di Landro, William Aepli, Rio Baran, Hannah Floyd, Erik Luijendijk, & Jonathan Levine. (2026). Arctic shrub leaf trait, phenology, and growth measurements from a multi-factor climate change experiment on the North Slope of Alaska (2023-2025). Arctic Data Center. doi:10.18739/A26Q1SK37.
      </p>


    </>
    );
  }