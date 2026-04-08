import React from "react";
import ProductCard from "../components/ProductCard";

function CatalogPage() {
  return (
    <div style={{padding:"20px"}}>
      <h1>Product Catalog</h1>
      <ProductCard/>
      <ProductCard/>
      <ProductCard/>
    </div>
  );
}

export default CatalogPage;
