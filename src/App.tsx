import { Link, Route, Routes } from "react-router";
import Home from "./pages/home/Home";
import Shrumbers from "./pages/shrumbers/Shrumbers";
import Shrubification from "./pages/shrubification/Shrubification";
import Team from "./pages/Team";
import ShrubLogo from "./components/logo/shrub_logo";
import Conservation from "./pages/Conservation";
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
          <Link to="/conservation">Conservation</Link>
          <Link to="/team">Team</Link>
        </div>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shrumbers" element={<Shrumbers />} />
        <Route path="/shrubification" element={<Shrubification />} />
        <Route path="/conservation" element={<Conservation />} />
        <Route path="/team" element={<Team />} />
      </Routes>
    </>
  );
}