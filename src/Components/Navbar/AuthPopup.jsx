import React, { useState } from "react";
import "./AuthPopup.scss";
import { login, register } from "../../api/auth";

const AuthPopup = ({ closePopup }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!formData.email || !formData.password || (!isLogin && !formData.name)) {
      setError("All fields are required!");
      return;
    }
    try {
      if (isLogin) {
        await login(formData.email, formData.password);
        alert("Login successful!");
      } else {
        await register(formData.name, formData.email, formData.password);
        alert("Registered successfully!");
        setIsLogin(true);
      }
      closePopup();
    } catch (err) {
      setError(err || "Something went wrong. Please try again.");
    }
  };

  return (
    <div className="auth-popup">
      <div className="auth-popup-content">
        <button className="close-btn" onClick={closePopup}>×</button>
        <h2>{isLogin ? "Login" : "Register"}</h2>
        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
              required
              autoComplete="name"
            />
          )}
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
            autoComplete="email"
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
            autoComplete="current-password"
          />
          {error && <p className="error">{error}</p>}
          <button type="submit">{isLogin ? "Login" : "Register"}</button>
        </form>
        <p className="toggle-text" onClick={() => setIsLogin(!isLogin)}>
          {isLogin ? "Don't have an account? Register" : "Already have an account? Login"}
        </p>
      </div>
    </div>
  );
};

export default AuthPopup;
