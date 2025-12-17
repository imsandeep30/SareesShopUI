import { useState } from "react";
import { NavLink } from "react-router-dom";
import "../styles/sidebar.css";

export default function Sidebar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Top bar */}
      <div className="topbar">
        <button className="menu-btn" onClick={() => setOpen(!open)}>
          ☰
        </button>
        <div className="top-title">Sarees Shop</div>
      </div>

      {/* Overlay */}
      {open && <div className="overlay" onClick={() => setOpen(false)}></div>}

      {/* Sidebar */}
      <div className={`sidebar ${open ? "open" : ""}`}>
        <NavLink to="/" onClick={() => setOpen(false)}>🏠 Home</NavLink>
        <NavLink to="/search" onClick={() => setOpen(false)}>🔍 Search</NavLink>
        <NavLink to="/upload" onClick={() => setOpen(false)}>➕ Upload</NavLink>
      </div>
    </>
  );
}
