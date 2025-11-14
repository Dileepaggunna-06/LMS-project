import React from "react";
import { Link } from "react-router-dom";
import "./Signup.css";

function Signup() {
  return (
    <div className="signup-container">
      <div className="signup-box">
        <h2>Signup Page</h2>
        <form>
          <div>
            <label>Full Name: </label>
            <input type="text" placeholder="Enter your name" />
          </div>
          <div>
            <label>Email: </label>
            <input type="email" placeholder="Enter your email" />
          </div>
          <div>
            <label>Password: </label>
            <input type="password" placeholder="Enter your password" />
          </div>
          <button type="submit">Sign Up</button>
        </form>
        <p className="login-text">
          Already have an account? <Link to="/">Login</Link>
        </p>
      </div>
    </div>
  );
}

export default Signup;
