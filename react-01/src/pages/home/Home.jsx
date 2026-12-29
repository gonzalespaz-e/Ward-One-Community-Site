import { Link } from "react-router-dom";
import Slideshow from "../../components/slideshow/Slideshow";
import TopicCard from "../../components/topic-card/TopicCard";
import "./Home.css";

import img1 from "../../assets/images/img1.jpg";
import wardOneHouses from "../../assets/images/ward-one-houses.png";
import img3_0 from "../../assets/images/3_0.jpg";
import greenStreet from "../../assets/images/Green Street and Assembly.png";
import stateHouse from "../../assets/images/image copy 2.png";
import frameHouses from "../../assets/images/image copy.png";
import exhibition from "../../assets/images/image.png";

const heroSlides = [
    { src: img1, alt: "Ward One community members" },
    { src: wardOneHouses, alt: "Ward One houses" },
    { src: img3_0, alt: "Historic Ward One street scene" },
];

const topicCards = [
    { to: "/photographs", img: stateHouse, label: "Overlooking the State House" },
    { to: "/photographs", img: frameHouses, label: "Colorized frame houses" },
    { to: "/photographs", img: exhibition, label: "Ward One modern exhibition" },
];

const Home = () => {
    return (
        <>
            <Slideshow
                slides={heroSlides}
                caption="Learn about the rich history of the community, view old photographs, catch up with the organization and get involved in all of our events"
            />

            <section id="discover-section" className="section">
                <div className="container discover-inner">
                    <img src={greenStreet} alt="Green Street and Assembly" />
                    <div>
                        <h1>Discover the historic Columbia community</h1>
                        <p>Take a step back in time and explore the people, places, and stories that shaped Columbia.
                            From bustling market days on Assembly Street to the neighborhoods that grew up around them,
                            these photos and memories preserve a community's rich heritage for generations to come.</p>
                        <Link to="/photographs" className="btn btn-gold">View photographs</Link>
                    </div>
                </div>
            </section>

            <section id="then-vs-today" className="section">
                <div className="container">
                    <h2><span className="highlight">Read about the community</span><br />Then vs Today</h2>
                    <div className="card-grid">
                        {topicCards.map((card) => (
                            <TopicCard key={card.label} to={card.to} img={card.img} label={card.label} />
                        ))}
                    </div>
                </div>
            </section>

            <section id="reunion-section">
                <div className="container reunion-inner">
                    <h2>Reunion Organization</h2>
                    <p>Read about our ongoing efforts to organize reunions among former community members,
                        descendants, and advocates</p>
                    <Link to="/events" className="btn btn-navy">Learn more</Link>
                </div>
            </section>
        </>
    );
};

export default Home;
