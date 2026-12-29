import PageLayout from "../../components/page-layout/PageLayout";
import "./Contact.css";

const Contact = () => {
    return (
        <PageLayout
            title="Contact Us"
            color="var(--banner-contact)"
            intro="Share a photograph, identify a face, or ask about joining the organization."
        >
            <address className="contact-details">
                Ward One Organization 501(c)(3)<br />
                PO Box 8391<br />
                Columbia, SC 29202<br />
                <a href="mailto:wardonecolumbia@gmail.com">wardonecolumbia@gmail.com</a>
            </address>
        </PageLayout>
    );
};

export default Contact;
