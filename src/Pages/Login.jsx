import React from "react";
import logo from "../logo.svg";

function Login() {
  return (
     <div className="login-card">
  <img src={logo} alt="logo" className="logo" />
  <h2>Welcome Back</h2>
  <p className="login-subtext">Login to access your dashboard</p>

  <input type="email" placeholder="Email Address" />
  <input type="password" placeholder="Password" />

  <p className="forgot-password">Forgot Password?</p>

  <button className="login-btn">Login</button>
</div>
  );
}

export default Login;



