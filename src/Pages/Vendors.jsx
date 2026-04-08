import React from "react";
import { Link } from "react-router-dom";

function Vendors() {
  return (
    <div className="page-container">
      <h1>Vendors</h1>

      <div className="card">
        <h4>Urban Furnish</h4>
        <p>Email: urban@email.com</p>
        <p>Status: Active</p>

        <Link to="/vendor-profile">
          <button>View Profile</button>
        </Link>
      </div>
    </div>
  );
}

export default Vendors;




