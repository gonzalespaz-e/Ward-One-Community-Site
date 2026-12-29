import PageLayout from "../../components/page-layout/PageLayout";
import "./Education.css";

const Education = () => {
    return (
        <PageLayout
            title="Education"
            color="var(--banner-education)"
            parent={{ to: "/photographs", label: "Photographs" }}
        >
            {/* Page content goes here */}
        </PageLayout>
    );
};

export default Education;
