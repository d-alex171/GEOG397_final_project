import { useState } from "react";

const STREAMLIT_URL = "http://localhost:8501";

export default function App() {
  const [name, setName] = useState("Alexey");

  // Changing the URL reloads the iframe with the new value
  const params = new URLSearchParams({ embed: "true", name });

  return (
    <main style={{ maxWidth: 800, margin: "0 auto", padding: 16 }}>
      <h1>My React App</h1>

      <label>
        Name: <input value={name} onChange={(e) => setName(e.target.value)} />
      </label>

      <iframe
        src={`${STREAMLIT_URL}/?${params}`}
        title="Streamlit dashboard"
        style={{ width: "100%", height: 600, border: 0, marginTop: 16 }}
      />
    </main>
  );
}