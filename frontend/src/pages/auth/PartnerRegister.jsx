import React from "react";
import { Link } from "react-router-dom";
import "../../App.css";
import "../../styles/variables.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const PartnerRegister = () => {
  const navigate = useNavigate();
  const Register = async (e) => {
    e.preventDefault();

    // Grab values from form inputs
    const restaurant_name = e.target.restaurant_name.value;
    const owner_name = e.target.owner_name.value;
    const email = e.target.email.value;
    const phone_no = e.target.phone_no.value;
    const address = e.target.address.value;
    const password = e.target.password.value;

    try {
      const response = await axios.post("http://localhost:3000/api/auth/food-partner/register", {
        restaurant_name,
        owner_name,
        email,
        phone_no,
        address,
        password
      }, {
        withCredentials: true
      });

      alert("Partner registered successfully!");
      console.log(response.data);
      navigate("/create-food");

    } catch (error) {
      console.error("Registration error:", error);
      alert("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">

        <div className="auth-header">
          <h2 className="logo">Partner Portal</h2>
        </div>

        <div className="auth-content">

          <h1>Register Your Business</h1>
          <p className="subtitle">
            Reach thousands of hungry customers with Food-Gram
          </p>

          <form className="auth-form" onSubmit={Register}>

            <div className="input-group">
              <label>Restaurant Name</label>
              <input
                type="text"
                name="restaurant_name"
                placeholder="e.g. The Burger Joint"
              />
            </div>

            <div className="input-group">
              <label>Owner Full Name</label>
              <input
                type="text"
                name="owner_name"
                placeholder="Enter full name"
              />
            </div>

            <div className="input-group">
              <label>Business Email</label>
              <input
                type="email"
                name="email"
                placeholder="owner@restaurant.com"
              />
            </div>

            <div className="input-group">
              <label>Business Phone</label>
              <input
                type="tel"
                name="phone_no"
                placeholder="+91 9876543210"
              />
            </div>

            <div className="input-group">
              <label>Business Address</label>
              <textarea
                name="address"
                placeholder="Enter full restaurant address"
                rows="3"
              ></textarea>
            </div>

            <div className="input-group">
              <label>Create Password</label>
              <input
                type="password"
                name="password"
                placeholder="Minimum 8 characters"
              />
            </div>

            <div className="checkbox-group">
              <input type="checkbox" required />
              <p>
                By registering you agree to our
                <span> Partner Terms </span>
                and
                <span> Privacy Policy</span>
              </p>
            </div>

            <button className="primary-btn" type="submit">
              Complete Registration
            </button>

          </form>

          <div className="auth-footer">
            <p>
              Already a partner?{" "}
              <Link to="/food-partner/login">Sign In</Link>
            </p>
          </div>

        </div>

      </div>
    </div>
  );
}

export default PartnerRegister;