import PageLayout from "../../components/page-layout/PageLayout";
import TopicCard from "../../components/topic-card/TopicCard";
import "./Photographs.css";

import residents from "../../assets/images/img2.png";
import churches from "../../assets/photos-imgs/churches.png";
import education from "../../assets/photos-imgs/education-imgs/BTWHS.png";
import today from "../../assets/photos-imgs/community.png";

const galleries = [
    { to: "/residents", img: residents, label: "Residents" },
    { to: "/churches", img: churches, label: "Churches" },
    { to: "/education", img: education, label: "Education" },
    { to: "/ward-one-today", img: today, label: "Ward One Today" },
];

const Photographs = () => {
    return (
        <PageLayout
            title="Photographs"
            color="var(--banner-photographs)"
            intro="Nothing captures the vibrant Ward One Community like the photographs shared by the residents. Each subject will take you to a gallery of photos."
        >
            <div className="card-grid photographs-grid">
                {galleries.map((gallery) => (
                    <TopicCard key={gallery.to} to={gallery.to} img={gallery.img} label={gallery.label} />
                ))}
            </div>
        </PageLayout>
    );
};

export default Photographs;
