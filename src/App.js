import React from "react";
import './App.css';
import Sidebar from "./components/Sidebar";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import ProductCatalog from "./Pages/ProductCatalog";
import Vendors from "./Pages/Vendors";
import Login from "./Pages/Login";
import VendorProfile from "./Pages/VendorProfile";

function App() {
  return (
    <Router>
      <div style={{ display: "flex" }}>
        <Sidebar />

         <div className="main-content">
  <div className="topbar">
    <h3>Dashboard</h3>

    <div className="topbar-right">
      <input type="text" placeholder="Search..." />
      <div className="user-profile">👤 Admin</div>
    </div>
  </div>

       <Routes>
            <Route path="/" element={<ProductCatalog />} />
            <Route path="/vendors" element={<Vendors />} />
            <Route path="/login" element={<Login />} />
            <Route path="/vendor-profile" element={<VendorProfile />} />
          </Routes>
        </div>
      </div>
    </Router>
  
  );
}


export default App;




 