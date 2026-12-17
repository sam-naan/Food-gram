import React from "react";
import { Link } from "react-router-dom";
import "../../App.css";
import "../../styles/variables.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const PartnerLogin = () => {
  const navigate = useNavigate();
  const Login = async (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;

    try {
      const Response = await axios.post("http://localhost:3000/api/auth/food-partner/login", {
        email,
        password
      }, {
        withCredentials: true
      });
      console.log(Response.data);
      alert("Login successful!");
      navigate("/create-food");
    } catch (error) {
      console.error("Login error:", error);
      alert("Invalid email or password. Please try again.");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">

        <div className="auth-header">
          <h2 className="logo">Partner Login</h2>
        </div>

        <div className="auth-content">

          <h1>Food-Gram</h1>
          <p className="subtitle">
            Manage your kitchen, orders and customers in one place
          </p>

          <form className="auth-form" onSubmit={Login}>

            <div className="input-group">
              <label>Email</label>
              <input
                type="email"
                name="email"
                placeholder="chef@restaurant.com"
              />
            </div>

            <div className="input-group">
              <label>Password</label>
              <input
                type="password"
                name="password"
                placeholder="Enter your password"
              />
            </div>

            <div className="forgot-password">
              <a>Forgot Password?</a>
            </div>

            <button className="primary-btn" type="submit">
              Sign In to Kitchen
            </button>

          </form>

          <div className="auth-footer">
            <p>
              New to Food-Gram?{" "}
              <Link to="/food-partner/register">Apply to be a Partner</Link>
            </p>
          </div>

        </div>

      </div>
    </div>
  );
}

export default PartnerLogin;