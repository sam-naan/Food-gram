import React from "react";
import { Link } from "react-router-dom";
import "../../App.css";
import "../../styles/variables.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const UserLogin = () => {

  const navigate = useNavigate();
  const Login = async (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;

    try {
      const Login = await axios.post("http://localhost:3000/api/auth/user/login", {
        email,
        password
      }, {
        withCredentials: true
      });
      alert("Login successful!");
      console.log(Login.data);
      navigate("/home");

    } catch (err) {
      console.error("Login error:", err);
      alert("Invalid email or password. Please try again.");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">

        <div className="auth-header">
          <h2 className="logo">Food-Gram</h2>
        </div>

        <div className="auth-content">

          <h1>Login</h1>
          <p className="subtitle">
            Connect with foodies & get delicious meals delivered
          </p>

          <form className="auth-form" onSubmit={Login}>

            <div className="input-group">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                placeholder="name@example.com"
              />
            </div>

            <div className="input-group">
              <div className="password-label">
                <label>Password</label>
                <a className="link">Forgot password?</a>
              </div>

              <input
                type="password"
                name="password"
                placeholder="Enter your password"
              />
            </div>

            <button className="primary-btn" type="submit">
              Log In
            </button>

          </form>

          <div className="divider">
            <span>OR</span>
          </div>

          <div className="social-buttons">
            <button type="button" className="social-btn">Google</button>
            <button type="button" className="social-btn">Apple</button>
          </div>

          <div className="food-partner-login">
            <p>Are you a food partner?</p>
            <button
              type="button"
              className="partner-btn"
              onClick={() => navigate("/food-partner/login")}
            >
              Partner Login
            </button>
          </div>

        </div>

        <div className="auth-footer">
          <p>
            Don't have an account?{" "}
            <Link to="/user/register">Create an account</Link>
          </p>
        </div>

      </div>
    </div>
  );
}

export default UserLogin;