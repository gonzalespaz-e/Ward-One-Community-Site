import { NavLink } from "react-router-dom";
import "./Navigation.css";

const links = [
    { to: "/", label: "Home" },
    { to: "/photographs", label: "Photos" },
    { to: "/events", label: "Events" },
    { to: "/articles", label: "Articles" },
    { to: "/contact", label: "Contact" },
];

const Navigation = ({ isOpen, onNavigate }) => {
    return (
        <nav id="header-nav" className={isOpen ? undefined : "hidden"}>
            <ul>
                {links.map((link) => (
                    <li key={link.to}>
                        <NavLink
                            to={link.to}
                            end={link.to === "/"}
                            className={({ isActive }) => (isActive ? "active" : undefined)}
                            onClick={onNavigate}
                        >
                            {link.label}
                        </NavLink>
                    </li>
                ))}
            </ul>
        </nav>
    );
};

export default Navigation;
