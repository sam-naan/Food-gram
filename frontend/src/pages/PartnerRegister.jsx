import "../App.css";
import { Link } from "react-router-dom";
import axios from "axios";

const PartnerRegister = () => {
  const Register = async (e) => {
    e.preventDefault();
    // Grab values from form inputs
    const restaurantName = e.target.restaurantName.value;
    const ownerName = e.target.ownerName.value;
    const email = e.target.email.value;
    const phone = e.target.phone.value;
    const address = e.target.address.value;
    const password = e.target.password.value;

    try {
      // Send registration data to backend API
      await axios.post("http://localhost:3000/api/auth/food-partner/register", {
        restaurantName,
        ownerName,
        email,
        phone,
        address,
        password
      });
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
                placeholder="e.g. The Burger Joint"
              />
            </div>

            <div className="input-group">
              <label>Owner Full Name</label>
              <input
                type="text"
                placeholder="Enter full name"
              />
            </div>

            <div className="input-group">
              <label>Business Email</label>
              <input
                type="email"
                placeholder="owner@restaurant.com"
              />
            </div>

            <div className="input-group">
              <label>Business Phone</label>
              <input
                type="tel"
                placeholder="+91 9876543210"
              />
            </div>

            <div className="input-group">
              <label>Business Address</label>
              <textarea
                placeholder="Enter full restaurant address"
                rows="3"
              ></textarea>
            </div>

            <div className="input-group">
              <label>Create Password</label>
              <input
                type="password"
                placeholder="Minimum 8 characters"
              />
            </div>

            <div className="checkbox-group">
              <input type="checkbox" />
              <p>
                By registering you agree to our
                <span> Partner Terms </span>
                and
                <span> Privacy Policy</span>
              </p>
            </div>

            <button className="primary-btn">
              Complete Registration
            </button>

          </form>

          <div className="auth-footer">
            <p>
              Already a partner?
              <a href="/food-partner/login"> Sign In</a>
            </p>
          </div>

        </div>

      </div>
    </div>
  );
}

export default PartnerRegister;