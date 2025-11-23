import React, { useState } from "react";
import NavBar from "./NavBar";
import StarField from "./StarField";
import "./SolarSystem.css";

const planets = [
  {
    name: "Mercury",
    color: "#b5b5b5",
    size: 15,
    orbitRadius: 80,
    orbitSpeed: 4.1,
    description: "The smallest planet and closest to the Sun. A day on Mercury lasts 59 Earth days.",
    stats: {
      diameter: "4,879 km",
      dayLength: "59 Earth days",
      yearLength: "88 Earth days",
      moons: 0,
      temperature: "-180 to 430°C",
    },
  },
  {
    name: "Venus",
    color: "#e6c87a",
    size: 22,
    orbitRadius: 120,
    orbitSpeed: 1.6,
    description: "The hottest planet with a thick toxic atmosphere. It rotates backwards compared to most planets.",
    stats: {
      diameter: "12,104 km",
      dayLength: "243 Earth days",
      yearLength: "225 Earth days",
      moons: 0,
      temperature: "465°C average",
    },
  },
  {
    name: "Earth",
    color: "#6b93d6",
    size: 24,
    orbitRadius: 160,
    orbitSpeed: 1,
    description: "Our home planet, the only known world with liquid water on the surface and life.",
    stats: {
      diameter: "12,742 km",
      dayLength: "24 hours",
      yearLength: "365.25 days",
      moons: 1,
      temperature: "15°C average",
    },
  },
  {
    name: "Mars",
    color: "#c1440e",
    size: 18,
    orbitRadius: 210,
    orbitSpeed: 0.53,
    description: "The Red Planet, home to the largest volcano and canyon in the solar system.",
    stats: {
      diameter: "6,779 km",
      dayLength: "24.6 hours",
      yearLength: "687 Earth days",
      moons: 2,
      temperature: "-65°C average",
    },
  },
  {
    name: "Jupiter",
    color: "#d8ca9d",
    size: 55,
    orbitRadius: 300,
    orbitSpeed: 0.084,
    description: "The largest planet, a gas giant with the Great Red Spot storm raging for centuries.",
    stats: {
      diameter: "139,820 km",
      dayLength: "10 hours",
      yearLength: "12 Earth years",
      moons: 95,
      temperature: "-110°C average",
    },
  },
  {
    name: "Saturn",
    color: "#f4d59e",
    size: 48,
    orbitRadius: 380,
    orbitSpeed: 0.034,
    description: "Famous for its stunning ring system made of ice and rock particles.",
    stats: {
      diameter: "116,460 km",
      dayLength: "10.7 hours",
      yearLength: "29 Earth years",
      moons: 146,
      temperature: "-140°C average",
    },
  },
  {
    name: "Uranus",
    color: "#d1e7e7",
    size: 35,
    orbitRadius: 450,
    orbitSpeed: 0.012,
    description: "An ice giant that rotates on its side, likely due to a massive collision.",
    stats: {
      diameter: "50,724 km",
      dayLength: "17.2 hours",
      yearLength: "84 Earth years",
      moons: 28,
      temperature: "-195°C average",
    },
  },
  {
    name: "Neptune",
    color: "#5b5ddf",
    size: 34,
    orbitRadius: 510,
    orbitSpeed: 0.006,
    description: "The windiest planet with storms reaching 2,100 km/h. Farthest from the Sun.",
    stats: {
      diameter: "49,244 km",
      dayLength: "16.1 hours",
      yearLength: "165 Earth years",
      moons: 16,
      temperature: "-200°C average",
    },
  },
];

export default function SolarSystem() {
  const [selectedPlanet, setSelectedPlanet] = useState(null);
  const [isPaused, setIsPaused] = useState(false);

  return (
    <>
      <StarField />
      <NavBar />
      <div className="solar-system-page">
        <header className="solar-header">
          <h1>Solar System Explorer</h1>
          <p className="subtitle">Click on any planet to learn more</p>
        </header>

        <div className="controls">
          <button
            className={`control-btn ${isPaused ? 'paused' : ''}`}
            onClick={() => setIsPaused(!isPaused)}
          >
            {isPaused ? "Resume Orbits" : "Pause Orbits"}
          </button>
        </div>

        <div className="solar-system-container">
          <div className={`solar-system ${isPaused ? 'paused' : ''}`}>
            {/* Sun */}
            <div className="sun" onClick={() => setSelectedPlanet({
              name: "Sun",
              color: "#fdb813",
              description: "Our star, a G-type main-sequence star containing 99.86% of the Solar System's mass.",
              stats: {
                diameter: "1,392,700 km",
                dayLength: "25 Earth days",
                yearLength: "230 million years (galactic orbit)",
                temperature: "5,500°C surface",
                age: "4.6 billion years",
              },
            })}>
              <div className="sun-glow"></div>
              <span className="planet-label sun-label">Sun</span>
            </div>

            {/* Planets */}
            {planets.map((planet, index) => (
              <div
                key={planet.name}
                className="orbit"
                style={{
                  width: planet.orbitRadius * 2,
                  height: planet.orbitRadius * 2,
                  animationDuration: `${20 / planet.orbitSpeed}s`,
                }}
              >
                <div
                  className="planet"
                  style={{
                    width: planet.size,
                    height: planet.size,
                    background: planet.name === "Saturn"
                      ? `linear-gradient(135deg, ${planet.color} 0%, #c9a227 100%)`
                      : planet.name === "Earth"
                      ? `linear-gradient(135deg, ${planet.color} 0%, #2d5016 50%, ${planet.color} 100%)`
                      : planet.name === "Jupiter"
                      ? `linear-gradient(180deg, ${planet.color} 0%, #a67c52 30%, #d8ca9d 50%, #a67c52 70%, ${planet.color} 100%)`
                      : planet.color,
                  }}
                  onClick={() => setSelectedPlanet(planet)}
                >
                  {planet.name === "Saturn" && <div className="saturn-ring"></div>}
                  <span className="planet-label">{planet.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Planet Info Panel */}
        {selectedPlanet && (
          <div className="planet-info-overlay" onClick={() => setSelectedPlanet(null)}>
            <div className="planet-info-card" onClick={(e) => e.stopPropagation()}>
              <button className="close-btn" onClick={() => setSelectedPlanet(null)}>
                &times;
              </button>
              <div
                className="planet-preview"
                style={{
                  background: selectedPlanet.color,
                  boxShadow: `0 0 60px ${selectedPlanet.color}40`
                }}
              >
                {selectedPlanet.name === "Sun" && <div className="sun-corona"></div>}
              </div>
              <h2>{selectedPlanet.name}</h2>
              <p className="planet-description">{selectedPlanet.description}</p>
              <div className="planet-stats">
                {Object.entries(selectedPlanet.stats).map(([key, value]) => (
                  <div key={key} className="stat-item">
                    <span className="stat-label">{key.replace(/([A-Z])/g, ' $1').trim()}</span>
                    <span className="stat-value">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        <div className="solar-footer">
          <p>Distances and sizes not to scale. Animation speeds represent relative orbital periods.</p>
        </div>
      </div>
    </>
  );
}
