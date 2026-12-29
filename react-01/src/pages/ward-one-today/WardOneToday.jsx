import PageLayout from "../../components/page-layout/PageLayout";
import PhotoCard from "../../components/photo-card/PhotoCard";

import founder from "../../assets/photos-imgs/today-imgs/founder.jpg";
import julyMeeting from "../../assets/photos-imgs/today-imgs/july-meeting.jpg";
import reunion from "../../assets/photos-imgs/today-imgs/reunion.jpg";
import saxon1 from "../../assets/photos-imgs/today-imgs/saxon-1.jpg";
import saxon2 from "../../assets/photos-imgs/today-imgs/saxon-2.jpg";
import saxon3 from "../../assets/photos-imgs/today-imgs/saxon-3.jpg";
import saxon4 from "../../assets/photos-imgs/today-imgs/saxon-4.jpg";
import saxon5 from "../../assets/photos-imgs/today-imgs/saxon-5.jpg";

const photos = [
    { _id: 1, title: "Beatrice Whitaker Richardson", location: "Founder", img: founder },
    { _id: 2, title: "July Meeting Day", location: "2007", img: julyMeeting },
    { _id: 3, title: "Reunion", img: reunion },
    { _id: 4, title: "Saxon Dedication", img: saxon1 },
    { _id: 5, title: "Saxon Dedication", img: saxon2 },
    { _id: 6, title: "Saxon Dedication", img: saxon3 },
    { _id: 7, title: "Saxon Dedication", img: saxon4 },
    { _id: 8, title: "Saxon Dedication", img: saxon5 }
];


const WardOneToday = () => {
    return (
        <PageLayout
            title="Ward One Today"
            color="var(--banner-today)"
            parent={{ to: "/photographs", label: "Photographs" }}
        >
            <div className="card-grid">
                {photos.map((photo) => (
                    <PhotoCard
                        key={photo._id}
                        title={photo.title}
                        location={photo.location}
                        img={photo.img}
                    />
                ))}
            </div>
        </PageLayout>
    );
};

export default WardOneToday;