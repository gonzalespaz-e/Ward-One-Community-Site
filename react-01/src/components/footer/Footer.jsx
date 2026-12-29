import { Link } from "react-router-dom";
import "./Footer.css";

const links = [
    { to: "/photographs", label: "Photos" },
    { to: "/residents", label: "Residents" },
    { to: "/churches", label: "Churches" },
    { to: "/education", label: "Education" },
    { to: "/ward-one-today", label: "Ward One Today" },
    { to: "/events", label: "Events" },
    { to: "/articles", label: "Articles" },
];

const Footer = () => {
    return (
        <footer className="main-footer">
            <div className="container footer-inner">
                <div>
                    <p className="footer-name">Ward One</p>
                    <p>Ward One Organization 501(c)(3)</p>
                </div>
                <nav aria-label="Footer">
                    <h2>Explore</h2>
                    <ul>
                        {links.map((link) => (
                            <li key={link.to}><Link to={link.to}>{link.label}</Link></li>
                        ))}
                    </ul>
                </nav>
                <div>
                    <h2><Link to="/contact">Contact</Link></h2>
                    <address>
                        PO Box 8391<br />
                        Columbia, SC 29202<br />
                        <a href="mailto:wardonecolumbia@gmail.com">wardonecolumbia@gmail.com</a>
                    </address>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
