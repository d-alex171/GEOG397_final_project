import { Link, Route, Routes } from "react-router";
import Home from "./pages/home/Home";
import Shrumbers from "./pages/Shrumbers";
import Shrubification from "./pages/Shrubification";
import Team from "./pages/Team";
import ShrubLogo from "./components/logo/shrub_logo";
import "./App.css"

export default function App() {
  return (
    <>
      
      <nav className="navigation">
        <ShrubLogo />
        <div className="links">
          <Link to="/">Home</Link>
          <Link to="/shrumbers">Shrumbers</Link>
          <Link to="/shrubification">Shrubification</Link>
          <Link to="/team">Team</Link>
        </div>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shrumbers" element={<Shrumbers />} />
        <Route path="/shrubification" element={<Shrubification />} />
        <Route path="/team" element={<Team />} />
      </Routes>
    </>
  );
}