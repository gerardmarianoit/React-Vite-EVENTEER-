// src/pages/UserDashboard.jsx
import React from 'react';
import { Link } from 'react-router-dom';

// 🚨 UPDATED COMPONENT: Receives all events and filters locally
const UserDashboard = ({ events }) => {
    const joinedEvents = events.filter(e => e.joined);

    return (
        <div className="dashboard-layout">
            <div className="sidebar">
                <h3>Volunteer Hub</h3>
                <Link to="/dashboard">My Events</Link>
                <Link to="/events">Browse All Events</Link>
            </div>

            <div className="dashboard-main">
                <h1>My Joined Events</h1>
                <p style={{ marginBottom: '40px', color: 'var(--color-subtle-text)' }}>
                    These are the events you've committed to.
                </p>

                <div className="event-grid">
                    {joinedEvents.length === 0 ? (
                         <div className="success-box" style={{ gridColumn: '1 / -1' }}>
                            <p style={{ margin: 0 }}>
                                You haven't signed up for any events yet. <Link to="/events">Start browsing opportunities!</Link>
                            </p>
                        </div>
                    ) : (
                        joinedEvents.map(event => (
                            <div key={event.id} className="event-card" style={{ borderLeft: `6px solid var(--color-primary)` }}>
                                <h3 style={{ color: 'var(--color-dark)', marginBottom: '5px' }}>{event.title}</h3>
                                <p style={{ marginBottom: '15px', color: 'var(--color-subtle-text)', fontWeight: '500' }}>Date: {event.date}</p>
                                
                                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                                    <span style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--color-subtle-text)' }}>
                                        Status: 
                                        <span className={`status-badge confirmed`} style={{ marginLeft: '10px' }}>
                                            Confirmed
                                        </span>
                                    </span>
                                    <Link to={`/events/${event.id}`} className="btn btn-secondary" style={{ padding: '8px 15px' }}>
                                        Details
                                    </Link>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
};

export default UserDashboard;