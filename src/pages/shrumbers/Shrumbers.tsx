const STREAMLIT_URL = "http://localhost:8501";


export default function Shrumbers() {
  return (
    <>
      <h1>Shrumbers</h1>

      <iframe
        src={`${STREAMLIT_URL}/?${new URLSearchParams({ embed: "true", name: "shrumbers"})}`}
        title="Streamlit dashboard"
        style={{ width: "100%", height: 600, border: 0, marginTop: 16 }}
      />
    </>
    );
  }