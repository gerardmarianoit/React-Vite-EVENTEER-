// src/pages/LandingPage.jsx
import { Link } from 'react-router-dom';

const LandingPage = () => {
  return (
    <div className="landing-page">
      <section className="hero">
        <h1>EVENTEER: Seamless Volunteer Coordination</h1>
        <p>
          Connect dedicated volunteers with impactful community projects. Find your next opportunity to make a difference.
        </p>
        <div className="cta-group">
          {/* 🚨 Removed "Browse Opportunities" button */}
          <Link to="/register" className="btn btn-primary btn-large">
            Start Volunteering Today
          </Link>
        </div>
      </section>

      <section className="features">
        <h2>Features Designed for Efficiency</h2>
        <div className="feature-grid">
          <div className="feature-card">
            <h3>Event Management</h3>
            <p>Dedicated tools to create, edit, and track volunteer signups for all your organization's events (Accessed via Admin Login).</p>
          </div>
          <div className="feature-card">
            <h3>Quick Registration</h3>
            <p>A fast, frictionless sign-up process for volunteers to get started right away.</p>
          </div>
          <div className="feature-card">
            <h3>Personalized Hub</h3>
            <p>Volunteers have a dedicated space to view status and updates on all their joined commitments.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;