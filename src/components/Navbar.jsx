import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="navbar">
      <h2 className="logo">FIT<span>GYM</span></h2>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/programs">Programs</Link>
        <Link to="/members">Members</Link>
      </div>
    </nav>
  );
}
