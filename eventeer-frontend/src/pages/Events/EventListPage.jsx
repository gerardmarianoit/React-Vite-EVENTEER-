// src/pages/Events/EventListPage.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const EventListPage = ({ events }) => {
    return (
        <div className="content" style={{ padding: '40px 0' }}>
            <h1 style={{ textAlign: 'center', marginBottom: '40px', borderBottom: 'none', paddingBottom: 0 }}>
                Available Volunteer Opportunities
            </h1>
            
            {events.length === 0 ? (
                <div className="success-box" style={{ maxWidth: '800px', margin: '60px auto', textAlign: 'center' }}>
                    <h3 style={{ color: 'var(--color-dark)' }}>No Events Available Right Now</h3>
                    <p style={{ color: 'var(--color-subtle-text)' }}>
                        We are currently planning our next round of community projects. Please check back later!
                    </p>
                </div>
            ) : (
                <div className="event-grid">
                    {events.map(event => (
                        <div key={event.id} className="event-card">
                            <h3 style={{ marginBottom: '5px' }}>{event.title}</h3>
                            <p style={{ color: 'var(--color-primary)', fontWeight: '600' }}>{event.date}</p>
                            <p style={{ marginTop: '10px', marginBottom: '15px', color: 'var(--color-subtle-text)' }}>
                                {event.details}
                            </p>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <span style={{ color: 'var(--color-subtle-text)', fontSize: '0.9rem' }}>
                                    {event.volunteers} volunteers needed
                                </span>
                                <Link to={`/events/${event.id}`} className="btn btn-secondary" style={{ padding: '8px 15px' }}>
                                    View Details
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default EventListPage;