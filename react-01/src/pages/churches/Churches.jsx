import PageLayout from "../../components/page-layout/PageLayout";
import PhotoCard from "../../components/photo-card/PhotoCard";
import "./Churches.css";

import antioch from "../../assets/photos-imgs/church-images/image1.png";
import antiochSign from "../../assets/photos-imgs/church-images/image2.png";
import clementRoad from "../../assets/photos-imgs/church-images/image3.png";
import clementRoadSign from "../../assets/photos-imgs/church-images/image4.png";
import jonesMemorial from "../../assets/photos-imgs/church-images/image5.png";
import newSamaritan from "../../assets/photos-imgs/church-images/image6.png";
import stJames from "../../assets/photos-imgs/church-images/image7.png";
import greaterStLuke from "../../assets/photos-imgs/church-images/image8.png";
import churchMembers from "../../assets/photos-imgs/church-images/image9.png";
import unionChurch from "../../assets/photos-imgs/church-images/union-church.jpg";
import unionDeaconesses from "../../assets/photos-imgs/church-images/union-deaconesses.jpg";
import unionTrustees from "../../assets/photos-imgs/church-images/union-trustees.jpg";
import unionSundaySchool from "../../assets/photos-imgs/church-images/union-sunday-school.jpg";
import unionMissionary from "../../assets/photos-imgs/church-images/union-missionary.jpg";
import unionUshers from "../../assets/photos-imgs/church-images/union-ushers.jpg";
import unionToday from "../../assets/photos-imgs/church-images/union-today.jpg";


const photos = [
    { _id: 1, title: "Antioch Baptist", img: antioch, alt: "Antioch Baptist Church" },
    { _id: 2, title: "Antioch Baptist", img: antiochSign, alt: "Antioch Baptist Church sign" },
    { _id: 3, title: "Clement Road", img: clementRoad, alt: "Clement Road Church of God" },
    { _id: 4, title: "Clement Road", img: clementRoadSign, alt: "Clement Road Church of God sign" },
    { _id: 5, title: "Jones Memorial", img: jonesMemorial, alt: "Jones Memorial Church" },
    { _id: 6, title: "New Samaritan Baptist", img: newSamaritan, alt: "New Samaritan Baptist Church" },
    { _id: 7, title: "St. James A.M.E.", img: stJames, alt: "St. James A.M.E. Church" },
    { _id: 8, title: "Greater St. Luke Baptist", img: greaterStLuke, alt: "The Greater St. Luke Baptist Church" },
    { _id: 9, title: "Union Baptist", img: unionChurch, alt: "Union Baptist Church" },
    { _id: 10, title: "Union Baptist Church oFficers, 1956", img: churchMembers },
    { _id: 11, title: "Union Baptist Deaconesses", img: unionDeaconesses },
    { _id: 12, title: "Union Baptist Trustees", img: unionTrustees },
    { _id: 13, title: "Union Baptist Sunday School Workers", img: unionSundaySchool },
    { _id: 14, title: "Union Baptist Missionary Society", img: unionMissionary },
    { _id: 15, title: "Union Baptist Usher Board", img: unionUshers },
    { _id: 16, title: "Union Baptist Today", img: unionToday }
];

const Churches = () => {
    return (
        <PageLayout
            title="Ward One Churches"
            color="var(--banner-churches)"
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

export default Churches;
