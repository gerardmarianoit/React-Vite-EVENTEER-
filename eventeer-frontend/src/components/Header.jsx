// src/components/Header.jsx
import { Link, useLocation } from 'react-router-dom';

const Header = ({ user, handleLogout }) => { 
    const { isAuthenticated, isAdmin } = user;
    const location = useLocation();

    // 🚨 FINAL CHECK: Determine if we are on the LITERALLY empty root path (i.e., "/")
    const isLandingPage = location.pathname === '/' || location.pathname.length <= 1;

    return (
        <header className="header">
            <div className="logo">
                <Link to="/">EVENTEER</Link>
            </div>
            <nav>
                {isAuthenticated ? (
                    // LOGGED-IN VIEW
                    <>
                        {/* ADMIN VIEW */}
                        {isAdmin ? (
                            <Link to="/admin" className="nav-admin">Event Management</Link>
                        ) : (
                            // VOLUNTEER VIEW
                            <>
                                <Link to="/dashboard" className="nav-user">My Events</Link>
                                <Link to="/events" className="btn-link">All Opportunities</Link>
                            </>
                        )}

                        <button 
                            className="btn-link"
                            onClick={handleLogout} 
                        >
                            Logout
                        </button>
                    </>
                ) : (
                    // LOGGED-OUT VIEW
                    <>
                        {/* 🚨 CONDITION APPLIED: Hidden only on the Landing Page */}
                        {!isLandingPage && (
                            <Link to="/events" className="btn-link">Browse Opportunities</Link>
                        )}
                        
                        <Link to="/login" className="btn-link">Sign In</Link>
                        <Link to="/register" className="btn btn-primary">Join Today</Link>
                    </>
                )}
            </nav>
        </header>
    );
};

export default Header;