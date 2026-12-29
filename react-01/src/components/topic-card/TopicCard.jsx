import { Link } from "react-router-dom";
import "./TopicCard.css";

/* Image card with an overlaid label. Place several inside a .card-grid. */
const TopicCard = ({ to, img, label }) => {
    return (
        <Link to={to} className="card">
            <img src={img} alt="" />
            <p>{label}</p>
        </Link>
    );
};

export default TopicCard;
