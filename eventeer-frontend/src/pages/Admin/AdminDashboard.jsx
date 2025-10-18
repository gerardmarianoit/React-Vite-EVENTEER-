// src/pages/Admin/AdminDashboard.jsx
import React, { useState } from 'react';

// --- EventForm Component (Modal) - REMAINS UNCHANGED ---

   // src/pages/Admin/AdminDashboard.jsx

// --- EventForm Component (Modal) - REVISED ---
const EventForm = ({ initialData, onSave, onClose }) => {
    const [title, setTitle] = useState(initialData?.title || '');
    const [date, setDate] = useState(initialData?.date || '');
    const [details, setDetails] = useState(initialData?.details || '');
    // 🚨 NEW STATE: Location
    const [location, setLocation] = useState(initialData?.location || '');

    const handleSubmit = (e) => {
        e.preventDefault();
        // 🚨 PASS LOCATION in onSave
        onSave({ ...initialData, title, date, details, location });
    };

    return (
        <div className="modal-backdrop">
            <div className="modal-content">
                <h3>{initialData ? 'Edit Event' : 'Create New Event'}</h3>
                <form onSubmit={handleSubmit}>
                    <label>Event Title</label>
                    <input 
                        type="text" 
                        value={title} 
                        onChange={(e) => setTitle(e.target.value)} 
                        required 
                        placeholder="e.g., Downtown Park Cleanup"
                    />
                    
                    <label>Date of Event</label>
                    <input 
                        type="date" 
                        value={date} 
                        onChange={(e) => setDate(e.target.value)} 
                        required 
                    />
                    
                    {/* 🚨 NEW INPUT FIELD */}
                    <label>Location / Address</label>
                    <input 
                        type="text" 
                        value={location} 
                        onChange={(e) => setLocation(e.target.value)} 
                        required
                        placeholder="e.g., City Hall Parking Lot, 123 Main St"
                    />
                    
                    <label>Event Details</label>
                    <textarea 
                        value={details} 
                        onChange={(e) => setDetails(e.target.value)} 
                        required
                        rows="4" 
                        placeholder="A detailed description of tasks and requirements."
                    />
                    
                    <div className="modal-actions">
                        <button type="button" onClick={onClose} className="btn btn-secondary">Cancel</button>
                        <button type="submit" className="btn btn-primary">
                            {initialData ? 'Update Event' : 'Create Event'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
// --- END EventForm Component ---

// ... (Rest of AdminDashboard component remains the same)
// --- END EventForm Component ---


// src/pages/Admin/AdminDashboard.jsx
// ... (The EventForm component definition above this remains unchanged)

const AdminDashboard = ({ events, handleAddEvent, handleEditEvent, handleDeleteEvent }) => {
    // ... (State and handler functions remain unchanged)
    const [editingEvent, setEditingEvent] = useState(null);
    const [isFormOpen, setIsFormOpen] = useState(false);

    const saveNewEvent = (formData) => {
        handleAddEvent(formData);
        setIsFormOpen(false);
    };
    const saveEditedEvent = (updatedEvent) => {
        handleEditEvent(updatedEvent);
        setEditingEvent(null);
        setIsFormOpen(false);
    };

    const totalVolunteers = events.reduce((sum, e) => sum + e.volunteers, 0);
    const activeEvents = events.filter(e => e.status === 'Active').length;
    
    // --- Render Component ---
    return (
        <div className="dashboard-main" style={{ margin: '40px auto', maxWidth: '1400px', padding: '50px' }}>
            <h1>Organizer Dashboard Overview</h1>

            {/* 🚨 CORRECTED: Using feature-grid for horizontal/compact layout */}
            <div className="feature-grid" style={{ marginBottom: '40px', gap: '30px' }}>
                
                <div className="stat-card primary-border">
                    <h3>Total Active Events</h3>
                    <p style={{ color: 'var(--color-primary)' }}>{activeEvents}</p>
                </div>
                <div className="stat-card secondary-border">
                    <h3>Total Volunteer Signups</h3>
                    <p style={{ color: 'var(--color-secondary)' }}>{totalVolunteers}</p>
                </div>
                <div className="stat-card" style={{ borderLeft: '5px solid var(--color-warning)' }}>
                    <h3>Past Events</h3>
                    <p style={{ color: 'var(--color-warning)' }}>{activeEvents}</p>
                </div>
            </div>
            
            {/* Event Management Table - Immediately follows the cards */}
            <h2 style={{ marginBottom: '30px', color: 'var(--color-dark)', fontWeight: '800', fontSize: '2rem' }}>
                Manage All Events
            </h2>
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '20px' }}>
                <button className="btn btn-primary btn-large" onClick={() => { setEditingEvent(null); setIsFormOpen(true); }}>
                    ➕ Create New Opportunity
                </button>
            </div>

            <table className="data-table">
                {/* ... Table content remains unchanged ... */}
                <thead>
                    <tr>
                        <th>Event Title</th>
                        <th>Date</th>
                        <th>Status</th>
                        <th>Signups</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {events.length === 0 ? (
                    <tr>
                        <td colSpan="5" style={{ textAlign: 'center', color: 'var(--color-subtle-text)', padding: '30px' }}>
                            No events created yet. 
                        </td>
                    </tr>
                    ) : (
                        events.map((event) => (
                            <tr key={event.id}>
                                <td>{event.title}</td>
                                <td>{event.date}</td>
                                <td><span className={`status-badge ${event.status.toLowerCase()}`}>{event.status}</span></td>
                                <td>{event.volunteers}</td>
                                <td>
                                    <button onClick={() => { setEditingEvent(event); setIsFormOpen(true); }} className="btn-icon">✏️</button>
                                    <button onClick={() => handleDeleteEvent(event.id)} className="btn-icon delete">🗑️</button>
                                </td>
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
            
            {/* Event Form Modal */}
            {isFormOpen && (
                <EventForm 
                    initialData={editingEvent}
                    onSave={editingEvent ? saveEditedEvent : saveNewEvent}
                    onClose={() => { setEditingEvent(null); setIsFormOpen(false); }}
                />
            )}
        </div>
    );
};

export default AdminDashboard;