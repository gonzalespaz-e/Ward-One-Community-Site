import PageLayout from "../../components/page-layout/PageLayout";
import "./Churches.css";

const Churches = () => {
    return (
        <PageLayout
            title="Ward One Churches"
            color="var(--banner-churches)"
            parent={{ to: "/photographs", label: "Photographs" }}
        >
            {/* Page content goes here */}
        </PageLayout>
    );
};

export default Churches;
