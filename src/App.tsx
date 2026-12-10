import { Link, Route, Routes } from "react-router";
import Home from "./pages/home/Home";
import Shrumbers from "./pages/shrumbers/Shrumbers";
import Shrubification from "./pages/shrubification/Shrubification";
import Shresearch from "./pages/shresearch/Shresearch";
import Shreferences from "./pages/shreferences/Shreferences";
import Team from "./pages/team/Team";
import ShrubLogo from "./components/logo/shrub_logo";
import "./App.css"


export default function App() {
  return (
    <>   
      <nav className="navigation">
        <ShrubLogo />
        <div className="links">
          <Link to="/">Home</Link>
          <Link to="/shrubification">Shrubification</Link>
          <Link to="/shrumbers">Shrumbers</Link>
          <Link to="/shresearch">Shresearch</Link>
          <Link to="/shreferences">Shreferences</Link>
          <Link to="/team">Team</Link>
        </div>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shrumbers" element={<Shrumbers />} />
        <Route path="/shrubification" element={<Shrubification />} />
        <Route path="/shresearch" element={<Shresearch />} />
        <Route path="/shreferences" element={<Shreferences />} />
        <Route path="/team" element={<Team />} />
      </Routes>
    </>
  );
}