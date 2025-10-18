// src/pages/Auth/LoginPage.jsx
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const LoginPage = ({ handleLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState(''); 
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Logic: Role determined by email content (case-insensitive)
    let role = 'user'; 
    if (email.toLowerCase().includes('admin') || email.toLowerCase().includes('organizer')) {
        role = 'admin'; 
    }
    
    handleLogin(role);

    // 🚨 UPDATED REDIRECT: Users always go to /events or /dashboard 
    // Admin users are implicitly protected by the /admin route itself.
    if (role === 'admin') {
        navigate('/admin'); // Admin goes to the Admin dashboard
    } else {
        navigate('/dashboard'); // Regular user goes to their personalized dashboard
    }
  };

  return (
    <div className="auth-page">
      <h2>Sign In to EVENTEER</h2>
      <form className="form-card" onSubmit={handleSubmit}>
        <label>Email Address</label>
        <input 
            type="email" 
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
            required 
            placeholder="Work or personal email"
        />
        <label>Password</label>
        <input 
            type="password" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
            required 
            placeholder="••••••••"
        />
        <button type="submit" className="btn btn-primary">Continue</button>
      </form>
      <p>
        Don't have an account? <Link to="/register" className="btn-link">Create an account</Link>
      </p>
    </div>
  );
};
export default LoginPage;