// src/pages/Auth/RegisterPage.jsx
import { Link } from 'react-router-dom';

const RegisterPage = () => {
  return (
    <div className="auth-page">
      <h2>Volunteer Registration</h2>
      <form className="form-card">
        <label>Full Name</label>
        <input type="text" required />
        <label>Email</label>
        <input type="email" required />
        <label>Password</label>
        <input type="password" required />
        <button type="submit" className="btn btn-primary">Register</button>
      </form>
      <p>Already have an account? <Link to="/login">Login here</Link></p>
    </div>
  );
};
export default RegisterPage;