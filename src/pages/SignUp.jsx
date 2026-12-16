import chair from "../assets/chair.png";
import "./SignUp.css";
function SignUp() {
  return (
    <div className="signup">
      <div className="signup-visual">
        <div className="logo">3legant.</div>
        <img src={chair} alt="Armchair with a blanket" />
      </div>

      <div className="signup-form-wrap">
        <form className="signup-form">
          <h1>Sign up</h1>
          <p>
            Already have an account? <a href="/signin">Sign in</a>
          </p>

          <input type="text" placeholder="Your name" />
          <input type="text" placeholder="Username" />
          <input type="email" placeholder="Email address" />

          <div className="password-field">
            <input type="password" placeholder="Password" />
            <button type="button">Show</button>
          </div>

          <label>
            <input type="checkbox" />
            I agree with <strong>Privacy Policy</strong> and{" "}
            <strong>Terms of Use</strong>
          </label>

          <button type="submit">Sign Up</button>
        </form>
      </div>
    </div>
  );
}

export default SignUp;
