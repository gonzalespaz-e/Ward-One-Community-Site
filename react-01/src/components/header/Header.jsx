import { useState } from "react";
import { Link } from "react-router-dom";
import "./Header.css"
import Navigation from "./navigation/Navigation";

const Header = () => {
    const [navOpen, setNavOpen] = useState(false);

    return (
        <header id="main-header">
            <div className="container header-inner">
                <Link to="/" className="site-name" onClick={() => setNavOpen(false)}>Ward One</Link>
                <button
                    id="nav-toggle"
                    aria-label="Menu"
                    aria-expanded={navOpen}
                    aria-controls="header-nav"
                    onClick={() => setNavOpen(!navOpen)}
                >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d={navOpen ? "M5 5l14 14M19 5L5 19" : "M3 6h18M3 12h18M3 18h18"} />
                    </svg>
                </button>
                <Navigation isOpen={navOpen} onNavigate={() => setNavOpen(false)} />
            </div>
        </header>
    );
};

export default Header;
