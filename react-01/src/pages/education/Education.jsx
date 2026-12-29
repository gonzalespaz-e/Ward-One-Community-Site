import PageLayout from "../../components/page-layout/PageLayout";
import PhotoCard from "../../components/photo-card/PhotoCard";
import "./Education.css";

import highSchool from "../../assets/photos-imgs/education-imgs/BTWHS.png";
import footballTeam from "../../assets/photos-imgs/education-imgs/Booker T. Washington Football Team.png";
import certificate from "../../assets/photos-imgs/education-imgs/Celia Dial Saxton Teaching Certificate.png";
import marker from "../../assets/photos-imgs/education-imgs/Saxton Marker.png";

const photos = [
    { _id: 1, title: "Booker T. Washington High School", img: highSchool, alt: "Booker T. Washington High School main building" },
    { _id: 2, title: "Booker T. Washington Football Team", img: footballTeam },
    { _id: 3, title: "Celia Dial Saxon Teaching Certificate", img: certificate },
    { _id: 4, title: "Saxon Marker", img: marker, alt: "Historical marker for Blossom Street School" },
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
                        img={photo.img}
                        alt={photo.alt}
                    />
                ))}
            </div>
        </PageLayout>
    );
};

export default Education;
