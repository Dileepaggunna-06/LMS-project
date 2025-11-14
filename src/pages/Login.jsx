import React from "react";
import { Link } from "react-router-dom";
import "./index.css";

function Login() {
  return (
    <div className="login-page">
      <div className="login-box">
        <h2>Login Page</h2>
        <form>
          <div>
            <label>Email: </label>
            <input type="email" placeholder="Enter your email" />
          </div>
          <div>
            <label>Password: </label>
            <input type="password" placeholder="Enter your password" />
          </div>

          {/* Corrected Link button */}
          <Link to="/home" className="link">
            <button type="button">Login</button>
          </Link>
        </form>

        <p>
          Don't have an account?{" "}
          <Link to="/signup" className="link">
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
