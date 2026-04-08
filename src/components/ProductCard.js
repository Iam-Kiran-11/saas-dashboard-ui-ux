import React from "react";

function ProductCard() {
  return (
    <div style={{
      background:"#f2f2f2",
      padding:"15px",
      marginBottom:"15px",
      borderRadius:"8px",
      display:"flex",
      justifyContent:"space-between"
    }}>
      <span>Product name</span>
      <span>Price</span>
      <button>View Details</button>
    </div>
  );
}

export default ProductCard;

 
