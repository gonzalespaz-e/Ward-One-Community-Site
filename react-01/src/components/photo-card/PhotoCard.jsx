import "./PhotoCard.css";

/* Captioned photo for the gallery pages. Place several inside a .card-grid. */
const PhotoCard = ({ title, location, img, alt }) => {
    return (
        <article className="photo-card">
            <div className="photo-card-head">
                <h2>{title}</h2>
                {location && <p>{location}</p>}
            </div>
            <img src={img} alt={alt || title} loading="lazy" />
        </article>
    );
};

export default PhotoCard;
