import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function RegisterPage() {
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // Logic gọi API Register của backend (FastAPI) hoặc Okta
    console.log("Registering user:", formData);
    navigate("/login"); 
  };

  return (
    <div className="av-auth-container">
      <div className="av-panel av-auth-card">
        <div className="av-logo-mark" style={{ margin: "0 auto 20px" }}>AI</div>
        <h2>Create Account</h2>
        <p className="av-muted">Join AnimalVision to start detecting</p>

        <form onSubmit={handleSubmit} className="av-stack-md" style={{ marginTop: '24px' }}>
          <div className="av-field">
            <label>Full Name</label>
            <input 
              type="text" 
              className="av-input" 
              placeholder="Nguyen Duc Anh"
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              required 
            />
          </div>
          <div className="av-field">
            <label>Email Address</label>
            <input 
              type="email" 
              className="av-input" 
              placeholder="anh.nguyen@student.com" 
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              required 
            />
          </div>
          <div className="av-field">
            <label>Password</label>
            <input 
              type="password" 
              className="av-input" 
              placeholder="••••••••" 
              onChange={(e) => setFormData({...formData, password: e.target.value})}
              required 
            />
          </div>
          <button type="submit" className="av-btn av-btn-primary" style={{ width: '100%' }}>
            Sign Up
          </button>
        </form>

        <p className="av-auth-footer">
          Already have an account? <Link to="/login">Sign in</Link>
        </p>
      </div>
    </div>
  );
}