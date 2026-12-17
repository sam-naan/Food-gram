import React from "react";
import { Link } from "react-router-dom";
import "../../App.css";
import "../../styles/variables.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const UserRegister = () => {

  const navigate = useNavigate();

  const Register = async (e) => {
    e.preventDefault();

    // Grab values from form inputs
    const firstName = e.target.firstName.value;
    const lastName = e.target.lastName.value;
    const username = e.target.username.value;
    const email = e.target.email.value;
    const password = e.target.password.value;


    try {
      const Response = await axios.post("http://localhost:3000/api/auth/user/register", {
        fullname: firstName + " " + lastName,
        username,
        email,
        password,
      },{
        withCredentials: true
      });
      alert("Account created successfully!");
      console.log(Response.data);
      navigate("/home");
    } catch (err) {
      console.error("Registration error:", err);
      alert("Something went wrong. Please try again.");
    }

  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h2 className="logo">Food-Gram</h2>
        </div>

        <div className="auth-content">
          <h1>Create Account</h1>
          <p className="subtitle">
            Join our foodie community today and start sharing your flavors.
          </p>

          {/* Attach Register to form submit */}
          <form className="auth-form" onSubmit={Register}>
            <div className="input-group">
              <label>First Name</label>
              <input type="text" name="firstName" placeholder="Enter your first name" />
            </div>

            <div className="input-group">
              <label>Last Name</label>
              <input type="text" name="lastName" placeholder="Enter your last name" />
            </div>

            <div className="input-group">
              <label>Username</label>
              <input type="text" name="username" placeholder="Choose a unique username" />
            </div>

            <div className="input-group">
              <label>Email</label>
              <input type="email" name="email" placeholder="Enter your email address" />
            </div>

            <div className="input-group">
              <label>Password</label>
              <input type="password" name="password" placeholder="Create a strong password" />
            </div>

            <div className="terms">
              <input type="checkbox" />
              <p>
                By signing up, you agree to our
                <span> Terms</span>, <span>Privacy Policy</span> and
                <span> Cookies Policy</span>.
              </p>
            </div>

            <button className="primary-btn" type="submit">
              Create Account
            </button>
          </form>

          <div className="divider">
            <span>OR</span>
          </div>

          <div className="social-buttons">
            <button type="button" className="social-btn">Google</button>
            <button type="button" className="social-btn">Facebook</button>
          </div>
        </div>

        <div className="auth-footer">
          <p>
            Already have an account?{" "}
            <Link to="/user/login">Log in</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default UserRegister;
