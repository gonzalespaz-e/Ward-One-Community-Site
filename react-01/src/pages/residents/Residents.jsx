import PageLayout from "../../components/page-layout/PageLayout";
import "./Residents.css";

const Residents = () => {
    return (
        <PageLayout
            title="Residents"
            color="var(--banner-residents)"
            parent={{ to: "/photographs", label: "Photographs" }}
        >
            {/* Page content goes here */}
        </PageLayout>
    );
};

export default Residents;
