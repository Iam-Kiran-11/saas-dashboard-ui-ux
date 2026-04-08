 import React from "react";

function VendorProfile() {
  return (
    <div className="page-container">
      <h1>Vendor Profile</h1>

      <div className="profile-layout">
        <div className="card">
          <h3>Urban Furnish</h3>
          <p>Email: urban@email.com</p>
          <p>Phone: +91 9876543210</p>
          <p>Status: Active</p>
        </div>

        <div className="card">
          <h3>Products Supplied</h3>
          <p>Office Chair</p>
          <p>Wooden Desk</p>
          <p>Bookshelf</p>
        </div>
      </div>
    </div>
  );
}

export default VendorProfile;

