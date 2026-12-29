import PageLayout from "../../components/page-layout/PageLayout";
import PhotoCard from "../../components/photo-card/PhotoCard";
import "./Education.css";

import highSchool from "../../assets/photos-imgs/education-imgs/BTWHS.png";
import footballTeam from "../../assets/photos-imgs/education-imgs/Booker T. Washington Football Team.png";
import certificate from "../../assets/photos-imgs/education-imgs/Celia Dial Saxton Teaching Certificate.png";
import marker from "../../assets/photos-imgs/education-imgs/Saxton Marker.png";
import btwSouth from "../../assets/photos-imgs/education-imgs/btw-south.jpg";
import btwNorth from "../../assets/photos-imgs/education-imgs/btw-north.jpg";
import btwVocational from "../../assets/photos-imgs/education-imgs/btw-vocational.jpg";

const photos = [
    { _id: 1, title: "Booker T. Washington High School", location: "Main Building", img: highSchool },
    { _id: 2, title: "Booker T. Washington High School", location: "Main Building, South View", img: btwSouth },
    { _id: 3, title: "Booker T. Washington High School", location: "Main Building, North View", img: btwNorth },
    { _id: 4, title: "Booker T. Washington High School", location: "Vocational Building", img: btwVocational },
    { _id: 5, title: "Booker T. Washington Football Team", img: footballTeam },
    { _id: 6, title: "Celia Dial Saxon Teaching Certificate", img: certificate },
    { _id: 7, title: "Saxon Marker", location: "Blossom Street School, marked in 2009", img: marker, alt: "Historical marker for Blossom Street School" },
];

const Education = () => {
    return (
        <PageLayout
            title="Ward One Education"
            color="var(--banner-education)"
            parent={{ to: "/photographs", label: "Photographs" }}
        >
            <div className="card-grid">
                {photos.map((photo) => (
                    <PhotoCard
                        key={photo._id}
                        title={photo.title}
                        location={photo.location}
                        img={photo.img}
                        alt={photo.alt}
                    />
                ))}
            </div>
        </PageLayout>
    );
};

export default Education;
