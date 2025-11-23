import React, { useState, useEffect } from "react";
import "./SpaceFacts.css";

const spaceFacts = [
  {
    fact: "A day on Venus is longer than its year. Venus takes 243 Earth days to rotate once but only 225 Earth days to orbit the Sun.",
    icon: "venus"
  },
  {
    fact: "Neutron stars are so dense that a teaspoon of their material would weigh about 6 billion tons on Earth.",
    icon: "star"
  },
  {
    fact: "The Sun makes up 99.86% of all mass in our Solar System. Jupiter takes up most of the remaining mass.",
    icon: "sun"
  },
  {
    fact: "There are more stars in the universe than grains of sand on all of Earth's beaches combined.",
    icon: "galaxy"
  },
  {
    fact: "Light from the Sun takes about 8 minutes and 20 seconds to reach Earth.",
    icon: "light"
  },
  {
    fact: "The footprints left by Apollo astronauts on the Moon will remain there for millions of years due to no wind or water erosion.",
    icon: "moon"
  },
  {
    fact: "Saturn's rings are made mostly of ice particles, rocky debris, and dust. They span up to 282,000 km but are only about 10 meters thick.",
    icon: "saturn"
  },
  {
    fact: "The largest known star, UY Scuti, has a radius about 1,700 times that of our Sun.",
    icon: "star"
  },
  {
    fact: "Space is completely silent because there's no atmosphere for sound waves to travel through.",
    icon: "silence"
  },
  {
    fact: "The Voyager 1 spacecraft, launched in 1977, is the most distant human-made object, over 14 billion miles from Earth.",
    icon: "rocket"
  },
  {
    fact: "Mars has the largest volcano in the solar system - Olympus Mons, which is about 13.6 miles high, nearly 3 times the height of Mount Everest.",
    icon: "mars"
  },
  {
    fact: "A full NASA space suit costs approximately $12 million, with 70% of that cost going to the backpack and control module.",
    icon: "astronaut"
  }
];

export default function SpaceFacts() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % spaceFacts.length);
        setIsAnimating(false);
      }, 500);
    }, 8000);

    return () => clearInterval(interval);
  }, []);

  const currentFact = spaceFacts[currentIndex];

  return (
    <div className="space-facts">
      <div className="facts-header">
        <span className="facts-icon">&#127776;</span>
        <h3>Did You Know?</h3>
      </div>
      <div className={`fact-content ${isAnimating ? "fade-out" : "fade-in"}`}>
        <p>{currentFact.fact}</p>
      </div>
      <div className="fact-progress">
        {spaceFacts.map((_, index) => (
          <span
            key={index}
            className={`progress-dot ${index === currentIndex ? "active" : ""}`}
            onClick={() => {
              setIsAnimating(true);
              setTimeout(() => {
                setCurrentIndex(index);
                setIsAnimating(false);
              }, 300);
            }}
          />
        ))}
      </div>
    </div>
  );
}
