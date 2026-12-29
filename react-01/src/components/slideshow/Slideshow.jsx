import { useState } from "react";
import "./Slideshow.css";

/*
 * Hero slideshow. `slides` is an array of { src, alt } objects.
 * `caption` shows in a bar along the bottom of the photo (below it on phones).
 */
const Slideshow = ({ slides, caption }) => {
    const [current, setCurrent] = useState(0);

    const next = () => setCurrent((current + 1) % slides.length);
    const prev = () => setCurrent((current - 1 + slides.length) % slides.length);

    return (
        <section className="slideshow">
            <div className="slides">
                {slides.map((slide, index) => (
                    <img
                        key={slide.src}
                        src={slide.src}
                        alt={slide.alt}
                        className={index === current ? undefined : "hidden"}
                    />
                ))}
                <button className="hero-arrow hero-arrow-left" aria-label="Previous slide" onClick={prev}>
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
                </button>
                <button className="hero-arrow hero-arrow-right" aria-label="Next slide" onClick={next}>
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
                </button>
            </div>
            <div className="hero-caption">
                <div className="container hero-caption-inner">
                    <p>{caption}</p>
                    <div className="hero-dots">
                        {slides.map((slide, index) => (
                            <button
                                key={slide.src}
                                className="hero-dot"
                                aria-label={`Show slide ${index + 1} of ${slides.length}`}
                                aria-current={index === current ? "true" : undefined}
                                onClick={() => setCurrent(index)}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Slideshow;
