import "../CSS/LoginSignUp.css";
const LoginSignUp = () => {
  return (
    <section className="loginsignup">
      <div className="loginsignup-container">
        <h1>Sign Up</h1>
        <div className="loginsignup-fields">
          <input type="text" placeholder='your name' />
          <input type="email" placeholder='enter your email address'/>
          <input type="password" placeholder='enter your password' />
        </div>
        <button>Continue</button>
        <p className="loginsignup-login">
          Already have an account ? <span>Login Here</span>
        </p>
        <div className="login-signup-agree">
          <input type="checkbox" name="" id="" />
          <p>By continuing, I agree to the terms and privacy policy</p>
        </div>
      </div>
    </section>
  )
}

export default LoginSignUp