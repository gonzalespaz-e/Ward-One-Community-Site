import PageLayout from "../../components/page-layout/PageLayout";
import EventCard from "../../components/event-card/EventCard";
import "./Events.css";

import parade1 from "../../assets/events-images/image1.png";
import parade2 from "../../assets/events-images/image2.png";
import parade3 from "../../assets/events-images/image3.png";
import parade4 from "../../assets/events-images/image4.png";


const reunionEvents = [
    {
        _id: 1,
        title: "Banquet",
        date: "Saturday, October 16, 2027",
        time: "6:00-10:00 PM",
        place: "Fort Jackson 1917 Club",
        address: "5700 Lee Road, Fort Jackson, SC 29206",
        note: "Tickets are $50, or $60 after August 1. Seating is limited and tickets will not be sold at the door.",
    },
    {
        _id: 2,
        title: "Worship Service",
        date: "Sunday, October 17, 2027",
        time: "9:00 AM",
        place: "New Samaritan Baptist Church",
        address: "930 Huger St. Columbia, SC 29201",
    },
];


const paradePhotos = [
    { _id: 1, img: parade1 },
    { _id: 2, img: parade2 },
    { _id: 3, img: parade3 },
    { _id: 4, img: parade4 },
];

const trips = [
    { _id: 1, year: 2024, place: "Orangeburg and Charleston, SC" },
    { _id: 2, year: 2016, place: "Myrtle Beach, SC" },
    { _id: 3, year: 2014, place: "Charleston, SC" },
    { _id: 4, year: 2012, place: "Savannah, GA" },
];

const Events = () => {
    return (
        <PageLayout
            title="Events"
            color="var(--banner-events)"
            intro="The Ward One Community brings former residents, families, and supporters together through gatherings that honor the neighborhood's history and lasting connections."
        >
            <section className="events-section">
                <h2> 2027 Reunion Weekend</h2>
                <div className="card-grid">
                    {reunionEvents.map((event) => (
                        <EventCard
                            key={event._id}
                            title={event.title}
                            date={event.date}
                            time={event.time}
                            place={event.place}
                            address={event.address}
                            note={event.note}
                        />
                    ))}
                </div>
                <p>For tickets, email <a href="mailto:wardonecolumbia@gmail.com">wardonecolumbia@gmail.com</a>.</p>
            </section>


            <section className="events-section">
                <h2>Martin Luther King, Jr. Parade</h2>
                <p>"We are not done with the old Ward One... Gone, but not forgotten"</p>
                <div className="parade-photos">
                    {paradePhotos.map((photo) => (
                        <img key={photo._id} src={photo.img} alt="Ward One in the Martin Luther King, Jr. Parade" />
                    ))}
                </div>
            </section>


            <section className="events-section">
                <h2>History Day Trips</h2>
                <p>The organization takes a trip in even years.</p>
                <ul>
                    {trips.map((trip) => (
                        <li key={trip._id}>{trip.year}: {trip.place}</li>
                    ))}
                </ul>
            </section>


            <section className="events-section">
                <h2> Become a Member</h2>
                <p>To join, plan on attending the meetings and paying the $5 per month membership dues.</p>
                <p>
                    <strong>Monthly meetings:</strong> third Saturday of each month at 2:00 PM<br />
                    New Samaritan Baptist Church, 930 Huger Street, Columbia, SC 29201
                </p>
                <p>To join or to buy a t-shirt or hat, email <a href="mailto:wardonecolumbia@gmail.com">wardonecolumbia@gmail.com</a>.</p>
            </section>
        </PageLayout>
    );
};

export default Events;