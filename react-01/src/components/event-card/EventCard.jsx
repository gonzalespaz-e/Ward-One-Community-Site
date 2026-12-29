import "./EventCard.css";


/* For given upcoming event: what, when, and where. */


const EventCard = ({ title, date, time, place, address, note }) => {
    return (
        <article className="event-card">
            <h3>{title}</h3>
            <p className="event-date">{date}, {time}</p>
            <p>{place}<br />{address}</p>
            {note && <p>{note}</p>}
        </article>
    );
};

export default EventCard;