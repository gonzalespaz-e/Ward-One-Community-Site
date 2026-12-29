import PageLayout from "../../components/page-layout/PageLayout";
import PhotoCard from "../../components/photo-card/PhotoCard";
import "./Residents.css";

import hurley from "../../assets/photos-imgs/residents-imgs/Hurley - Main Street.png";
import hurleyPartyMain from "../../assets/photos-imgs/residents-imgs/Hurley Party - Main Street.png";
import hurleyPartyWayne from "../../assets/photos-imgs/residents-imgs/Hurley Party - Wayne Street.png";
import hurleyManigault from "../../assets/photos-imgs/residents-imgs/Mrs. Hurley-Manigault - Main Street.png";
import mrsHurley from "../../assets/photos-imgs/residents-imgs/Mrs. Hurley.png";
import shirleyFrank from "../../assets/photos-imgs/residents-imgs/Shirley & Frank Jr - SC Statehouse.png";
import wilhelminaTaylor from "../../assets/photos-imgs/residents-imgs/Wilhelmina Taylor.png";
import unidentified from "../../assets/photos-imgs/residents-imgs/image.png";

const photos = [
    { _id: 1, title: "Hurley", location: "Main Street", img: hurley, alt: "Hurley at Main Street" },
    { _id: 2, title: "Hurley Party", location: "Main Street", img: hurleyPartyMain, alt: "Hurley Party at Main Street" },
    { _id: 3, title: "Hurley Party", location: "Wayne Street", img: hurleyPartyWayne, alt: "Hurley Party at Wayne Street" },
    { _id: 4, title: "Mrs. Hurley-Manigault", location: "Main Street", img: hurleyManigault, alt: "Mrs. Hurley-Manigault at Main Street" },
    { _id: 5, title: "Mrs. Hurley", location: "Main Street", img: mrsHurley, alt: "Mrs. Hurley at Main Street" },
    { _id: 6, title: "Shirley & Frank Jr", location: "SC Statehouse", img: shirleyFrank, alt: "Shirley & Frank Jr at SC Statehouse" },
    { _id: 7, title: "Wilhelmina Taylor", img: wilhelminaTaylor },
    { _id: 8, title: "Unidentified", img: unidentified, alt: "Unidentified Ward One photograph" },
];

const Residents = () => {
    return (
        <PageLayout
            title="Ward One Residents"
            color="var(--banner-residents)"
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

export default Residents;
