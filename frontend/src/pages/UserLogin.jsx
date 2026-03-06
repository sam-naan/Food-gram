import "../App.css";

function UserLogin() {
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

          <form className="auth-form">

            <div className="input-group">
              <label>Email Address</label>
              <input
                type="email"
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
                placeholder="Enter your password"
              />
            </div>

            <button className="primary-btn">
              Log In
            </button>

          </form>

          <div className="divider">
            <span>OR</span>
          </div>

          <div className="social-buttons">
            <button className="social-btn">Google</button>
            <button className="social-btn">Apple</button>
          </div>

          <div className="food-partner-login">
            <p>Are you a food partner?</p>
            <button className="partner-btn">
              <a href="/food-partner/login"> Partner Login</a>
            </button>
          </div>

        </div>

        <div className="auth-footer">
          <p>
            Don't have an account?
            <a href="/user/register"> Create an account</a>
          </p>
        </div>

      </div>
    </div>
  );
}

export default UserLogin;