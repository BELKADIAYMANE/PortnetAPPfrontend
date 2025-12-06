import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./Login.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (email === "aymane123@gmail.com" && password === "123456") {
      localStorage.setItem("isAuthenticated", "true");
      navigate("/dashboard");
    } else {
      setError("Invalid email or password");
    }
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
          Welcome to <span>PortNet</span>
        </h2>
        <p className="subtitle">Digital Trade Facilitation Platform</p>

        <form onSubmit={handleSubmit} className="login-form">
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

          <button type="submit">Login</button>
          {error && <p className="error">{error}</p>}
        </form>

        {/* 👇 Add this below the form */}
        <p className="register-text">
          Don’t have an account?{" "}
          <Link to="/register" className="register-link">
            Create one
          </Link>
        </p>

        <footer className="footer-text">
          © 2025 PortNet S.A. | All Rights Reserved
        </footer>
      </div>
    </div>
  );
}

export default Login;
