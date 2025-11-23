import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import StarField from "./StarField";
import "./Home.css";

export default function Home() {
  const [loaded, setLoaded] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    setLoaded(true);

    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <>
      <StarField />
      <div className={`home ${loaded ? "loaded" : ""}`}>
        <div className="home-content">
          <div
            className="floating-astronaut"
            style={{
              transform: `translate(${mousePosition.x}px, ${mousePosition.y}px)`,
            }}
          >
            <span role="img" aria-label="astronaut">&#128125;</span>
          </div>

          <h1 className="home-title">
            <span className="title-line">Space</span>
            <span className="title-line accent">Journey</span>
          </h1>

          <p className="home-subtitle">
            Embark on an extraordinary voyage through the cosmos
          </p>

          <div className="home-actions">
            <Link className="primary-btn" to="/explore">
              <span className="btn-text">Begin Your Journey</span>
              <span className="btn-icon">&#10132;</span>
              <div className="btn-glow"></div>
            </Link>

            <Link className="secondary-btn" to="/nasaphoto">
              <span>Today's Space Photo</span>
            </Link>
          </div>

          <div className="scroll-indicator">
            <span>Scroll to discover</span>
            <div className="scroll-arrow">
              <span>&#8595;</span>
            </div>
          </div>
        </div>

        <section className="preview-section">
          <h2>What Awaits You</h2>
          <div className="preview-grid">
            <div className="preview-card">
              <div className="preview-icon">&#127759;</div>
              <h3>Solar System</h3>
              <p>Interactive exploration of all 8 planets with real data</p>
            </div>
            <div className="preview-card">
              <div className="preview-icon">&#128506;</div>
              <h3>Mars Rovers</h3>
              <p>Latest images directly from Curiosity and Perseverance</p>
            </div>
            <div className="preview-card">
              <div className="preview-icon">&#128248;</div>
              <h3>Daily Discovery</h3>
              <p>NASA's Astronomy Picture of the Day</p>
            </div>
          </div>
        </section>

        <footer className="home-footer">
          <p>Powered by NASA Open APIs</p>
          <div className="footer-links">
            <a href="https://api.nasa.gov" target="_blank" rel="noopener noreferrer">
              NASA API
            </a>
          </div>
        </footer>
      </div>
    </>
  );
}
