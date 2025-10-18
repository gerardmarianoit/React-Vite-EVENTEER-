// src/components/EventCard.jsx (Minimal)
import { Link } from 'react-router-dom';

const EventCard = ({ event = { id: 99, title: "Test Event", description: "This is a placeholder." } }) => {
    return (
        <div className="event-card">
            <h3>{event.title}</h3>
            <p>{event.description}</p>
            <Link to={`/events/${event.id}`} className="btn btn-secondary">Details</Link>
        </div>
    );
};
export default EventCard;