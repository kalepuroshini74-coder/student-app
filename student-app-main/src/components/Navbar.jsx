import { NavLink } from "react-router-dom";

const navStyle = ({ isActive }) => ({
  color: isActive ? "#f39c12" : "white",
  textDecoration: "none",
  fontWeight: isActive ? "bold" : "normal",
  fontSize: "18px",
});

export default function Navbar() {
  return (
    <nav
      style={{
        backgroundColor: "#2c3e50",
        padding: "15px",
        display: "flex",
        justifyContent: "center",
        gap: "40px",
        boxShadow: "0px 2px 5px gray",
      }}
    >
      <NavLink to="/" style={navStyle}>
        🏠 Home
      </NavLink>

      <NavLink to="/about" style={navStyle}>
        ℹ️ About
      </NavLink>

      <NavLink to="/students" style={navStyle}>
        🎓 Students
      </NavLink>
    </nav>
  );
}