// src/pages/Events/EventDetailsPage.jsx
import React from 'react';
import { useParams, Navigate } from 'react-router-dom';

// 🚨 NEW COMPONENT: Event details and join button
const EventDetailsPage = ({ events, handleJoinEvent, user }) => {
    const { id } = useParams();
    const eventId = parseInt(id);
    const event = events.find(e => e.id === eventId);
    
    // If event not found or mock data issue, redirect to event list
    if (!event) {
        return <Navigate to="/events" />;
    }

    const isJoined = event.joined;
    const isReadyToJoin = user.isAuthenticated && !isJoined;

    const handleJoinClick = () => {
        if (!user.isAuthenticated) {
            alert('Please log in or register to join an event.');
        } else if (!isJoined) {
            handleJoinEvent(eventId);
            alert(`Successfully joined ${event.title}! See it in your "My Events" dashboard.`);
        }
    };

    return (
        <div className="content" style={{ maxWidth: '800px', margin: '40px auto', padding: 0 }}>
            <div className="dashboard-main" style={{ boxShadow: 'none', border: 'none', padding: 0, background: 'none' }}>
                <h1 style={{ fontSize: '3rem', borderBottom: 'none' }}>{event.title}</h1>
                <p style={{ color: 'var(--color-primary)', fontSize: '1.2rem', fontWeight: '600', marginBottom: '30px' }}>
                    🗓️ {event.date}
                </p>

                <div style={{ background: 'var(--color-light)', padding: '30px', borderRadius: 'var(--border-radius-lg)', boxShadow: 'var(--box-shadow-premium)' }}>
                    <h3 style={{ color: 'var(--color-dark)', borderBottom: '1px solid var(--color-border)', paddingBottom: '10px', marginBottom: '20px' }}>
                        Event Details
                    </h3>
                    <p style={{ color: 'var(--color-subtle-text)', marginBottom: '30px', lineHeight: '1.8' }}>
                        {event.details || 'No detailed description available for this event yet.'}
                        <br/><br/>
                        **Location:** Community Center Main Hall
                        <br/>
                        **Time:** 9:00 AM - 4:00 PM
                    </p>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '20px', borderTop: '1px solid var(--color-border)' }}>
                        <p style={{ fontSize: '1.1rem', fontWeight: 600 }}>
                            Volunteers: 
                            <span style={{ color: 'var(--color-secondary)', marginLeft: '10px' }}>{event.volunteers}</span>
                        </p>
                        
                        <button 
                            className={`btn ${isJoined ? 'btn-secondary' : 'btn-primary'}`} 
                            onClick={handleJoinClick}
                            disabled={!user.isAuthenticated || isJoined}
                            style={{ opacity: !user.isAuthenticated ? 0.6 : 1 }}
                        >
                            {isJoined ? '✅ Already Joined' : '🚀 Join Event'}
                        </button>
                    </div>
                    {!user.isAuthenticated && (
                        <p style={{ textAlign: 'right', marginTop: '10px', color: 'var(--color-danger)', fontSize: '0.9rem' }}>
                            (You must be logged in to join.)
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default EventDetailsPage;