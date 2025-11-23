import React from "react";
import { Link } from "react-router-dom";
import StarField from "./StarField";
import SpaceFacts from "./SpaceFacts";
import "./Explore.css";

const explorations = [
  {
    id: "apod",
    title: "Picture of the Day",
    description: "NASA's Astronomy Picture of the Day featuring stunning cosmic imagery",
    icon: "camera",
    path: "/nasaphoto",
    gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
  },
  {
    id: "mars",
    title: "Mars Rovers",
    description: "Explore the Red Planet through the eyes of Curiosity, Perseverance, and more",
    icon: "mars",
    path: "/mars",
    gradient: "linear-gradient(135deg, #ff6b6b 0%, #c1440e 100%)",
  },
  {
    id: "solar",
    title: "Solar System",
    description: "Interactive journey through our cosmic neighborhood and all its planets",
    icon: "orbit",
    path: "/solarsystem",
    gradient: "linear-gradient(135deg, #fdb813 0%, #ff9800 100%)",
  },
];

const IconCamera = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="48" height="48">
    <path d="M12 15.2a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4z" />
    <path d="M9 2L7.17 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2h-3.17L15 2H9zm3 15c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5z" />
  </svg>
);

const IconMars = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="48" height="48">
    <circle cx="12" cy="12" r="10" opacity="0.3" />
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" />
    <circle cx="8" cy="10" r="2" />
    <circle cx="15" cy="8" r="1.5" />
    <circle cx="14" cy="14" r="2.5" />
  </svg>
);

const IconOrbit = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="48" height="48">
    <circle cx="12" cy="12" r="3" />
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" opacity="0.3" />
    <ellipse cx="12" cy="12" rx="10" ry="4" fill="none" stroke="currentColor" strokeWidth="1.5" transform="rotate(-30 12 12)" />
  </svg>
);

const getIcon = (iconName) => {
  switch (iconName) {
    case "camera":
      return <IconCamera />;
    case "mars":
      return <IconMars />;
    case "orbit":
      return <IconOrbit />;
    default:
      return null;
  }
};

export default function Explore() {
  return (
    <>
      <StarField />
      <div className="explore-page">
        <header className="explore-header">
          <Link to="/" className="back-home">
            <span>&larr;</span> Home
          </Link>
          <h1>Explore the Universe</h1>
          <p className="tagline">Your gateway to the cosmos</p>
        </header>

        <div className="exploration-grid">
          {explorations.map((item) => (
            <Link
              key={item.id}
              to={item.path}
              className="exploration-card"
              style={{ "--card-gradient": item.gradient }}
            >
              <div className="card-icon">{getIcon(item.icon)}</div>
              <h2>{item.title}</h2>
              <p>{item.description}</p>
              <div className="card-arrow">
                <span>&rarr;</span>
              </div>
              <div className="card-glow"></div>
            </Link>
          ))}
        </div>

        <section className="facts-section">
          <SpaceFacts />
        </section>

        <section className="mission-statement">
          <h2>Our Mission</h2>
          <p>
            Space Journey brings the wonders of the universe to your screen.
            Using data from NASA's open APIs, we connect you with real imagery
            from Mars rovers, daily astronomical discoveries, and interactive
            explorations of our solar system.
          </p>
          <div className="mission-stats">
            <div className="stat">
              <span className="stat-number">4</span>
              <span className="stat-label">Mars Rovers</span>
            </div>
            <div className="stat">
              <span className="stat-number">8</span>
              <span className="stat-label">Planets</span>
            </div>
            <div className="stat">
              <span className="stat-number">&#8734;</span>
              <span className="stat-label">Discoveries</span>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
