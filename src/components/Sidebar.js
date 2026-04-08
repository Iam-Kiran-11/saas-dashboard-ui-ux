import React from "react";

import { NavLink } from "react-router-dom";


function Sidebar() {
  return (
    <div className="sidebar">
      <h2 className="logo">SaaS Dashboard</h2>
      <h3>Logo</h3>

      <NavLink to="/" className="nav-link">
        📦 Product Catalog
      </NavLink>

      <NavLink to="/vendors" className="nav-link">
        🏢 Vendors
      </NavLink>

      <NavLink to="/login" className="nav-link">
        🔑 Login
      </NavLink>
    </div>
  );
}

export default Sidebar;