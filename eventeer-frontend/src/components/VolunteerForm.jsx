// src/components/VolunteerForm.jsx
import React, { useState } from 'react';

const VolunteerForm = ({ eventTitle, eventId }) => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState(''); // Optional message
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        // **API Integration Point:** Send form data (name, email, message, eventId) to your backend
        console.log({ eventId, name, email, message });
        
        setIsSubmitted(true);
        // Clear form after success if needed
    };

    if (isSubmitted) {
        return (
            <div className="success-box">
                <h3>🎉 Thank You!</h3>
                <p>You have successfully signed up for **{eventTitle}**.</p>
                <p>A confirmation and all future **Event Updates** will be sent to your email.</p>
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit} className="form-card">
            <h3>Join This Event</h3>
            <label>Name*</label>
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} required />

            <label>Contact Email*</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            
            <label>Optional Message for Organizers</label>
            <textarea value={message} onChange={(e) => setMessage(e.target.value)} rows="3"></textarea>

            <button type="submit" className="btn btn-primary">
                Confirm My Spot
            </button>
        </form>
    );
};

export default VolunteerForm;