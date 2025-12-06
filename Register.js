import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./Login.css"; // reuse same styling

function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    // Simple fake signup
    localStorage.setItem("registeredUser", email);
    localStorage.setItem("registeredPassword", password);
    alert("Account created successfully!");
    navigate("/");
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <img
          src="https://www.portnet.ma/documents/d/portail-federateur/portnetdigitalservices-png-1?download=true"
          alt="PortNet Logo"
          className="login-logo"
        />

        <h2>
          Create Your <span>PortNet</span> Account
        </h2>
        <p className="subtitle">Join the Digital Trade Platform</p>

        <form onSubmit={handleRegister} className="login-form">
          <div className="input-group">
            <input
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="input-group">
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div className="input-group">
            <input
              type="password"
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit">Create Account</button>
          {error && <p className="error">{error}</p>}
        </form>

        <p className="register-text">
          Already have an account?{" "}
          <Link to="/" className="register-link">
            Login here
          </Link>
        </p>

        <footer className="footer-text">
          © 2025 PortNet S.A. | All Rights Reserved
        </footer>
      </div>
    </div>
  );
}

export default Register;
