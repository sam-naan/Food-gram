import "../App.css";

const PartnerLogin = () => {
  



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

          <form className="auth-form">

            <div className="input-group">
              <label>Email</label>
              <input
                type="email"
                placeholder="chef@restaurant.com"
              />
            </div>

            <div className="input-group">
              <label>Password</label>
              <input
                type="password"
                placeholder="Enter your password"
              />
            </div>

            <div className="forgot-password">
              <a>Forgot Password?</a>
            </div>

            <button className="primary-btn">
              Sign In to Kitchen
            </button>

          </form>

          <div className="auth-footer">
            <p>
              New to Food-Gram?
              <a href="/food-partner/register"> Apply to be a Partner</a>
            </p>
          </div>

        </div>

      </div>
    </div>
  );
}

export default PartnerLogin;