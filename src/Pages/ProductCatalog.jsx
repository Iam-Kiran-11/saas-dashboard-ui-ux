import React from "react";

function ProductCatalog() {
  return (
    <div className="page-container">
  <h1>Product Catalog</h1>

  <div className="search-bar">
    <input type="text" placeholder="Search products..." />
  </div>

  <div className="card-grid">
    <div className="card">
      <div className="product-image"></div>
      <h4>Office Chair</h4>
      <p>Category: Furniture</p>
      <p>Vendor: Urban Furnish</p>
      <p>₹5,000</p>
      <button>View Details</button>
    </div>

    <div className="card">
      <div className="product-image"></div>
      <h4>Wooden Desk</h4>
      <p>Category: Office</p>
      <p>Vendor: Smart Interiors</p>
      <p>₹8,000</p>
      <button>View Details</button>
    </div>
  </div>
</div>

  );
}

export default ProductCatalog;





