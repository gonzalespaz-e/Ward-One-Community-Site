import { Link } from "react-router-dom";
import "./PageLayout.css";

/*
 * Shared frame for every inner page: title banner on top, content below.
 * Put the page's content between the tags. While a page has no content,
 * a short "Coming soon" line shows instead.
 *
 * title  - page heading
 * intro  - optional sentence under the heading
 * color  - banner background, one of the --banner-* values in index.css
 * parent - optional { to, label } link shown above the heading
 */
const PageLayout = ({ title, intro, color, parent, children }) => {
    return (
        <>
            <section className="page-banner" style={{ background: color }}>
                <div className="container">
                    {parent && <Link to={parent.to} className="page-parent">&larr; {parent.label}</Link>}
                    <h1>{title}</h1>
                    {intro && <p>{intro}</p>}
                </div>
            </section>
            <div className="container section">
                {children || <p className="page-empty">Coming soon</p>}
            </div>
        </>
    );
};

export default PageLayout;
