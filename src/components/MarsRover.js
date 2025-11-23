import React, { useState, useEffect, useCallback } from "react";
import NavBar from "./NavBar";
import Loader from "./Loader";
import StarField from "./StarField";
import "./MarsRover.css";

const apiKey = process.env.REACT_APP_NASA_API_KEY;

const rovers = [
  { name: "curiosity", displayName: "Curiosity", active: true, landingDate: "2012-08-06" },
  { name: "perseverance", displayName: "Perseverance", active: true, landingDate: "2021-02-18" },
  { name: "opportunity", displayName: "Opportunity", active: false, landingDate: "2004-01-25" },
  { name: "spirit", displayName: "Spirit", active: false, landingDate: "2004-01-04" },
];

export default function MarsRover() {
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedRover, setSelectedRover] = useState("curiosity");
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [error, setError] = useState(null);

  const fetchPhotos = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(
        `https://api.nasa.gov/mars-photos/api/v1/rovers/${selectedRover}/latest_photos?api_key=${apiKey}`
      );
      const data = await res.json();

      if (data.latest_photos && data.latest_photos.length > 0) {
        setPhotos(data.latest_photos.slice(0, 20));
      } else {
        setPhotos([]);
      }
    } catch (err) {
      setError("Failed to fetch Mars photos. Please try again.");
      setPhotos([]);
    }
    setLoading(false);
  }, [selectedRover]);

  useEffect(() => {
    fetchPhotos();
  }, [fetchPhotos]);

  const currentRover = rovers.find((r) => r.name === selectedRover);

  return (
    <>
      <StarField />
      <NavBar />
      <div className="mars-rover-page">
        <header className="mars-header">
          <h1>Mars Rover Gallery</h1>
          <p className="subtitle">Explore the Red Planet through the eyes of NASA's rovers</p>
        </header>

        <div className="rover-selector">
          {rovers.map((rover) => (
            <button
              key={rover.name}
              className={`rover-btn ${selectedRover === rover.name ? "active" : ""} ${
                rover.active ? "active-mission" : "completed-mission"
              }`}
              onClick={() => setSelectedRover(rover.name)}
            >
              <span className="rover-name">{rover.displayName}</span>
              <span className="rover-status">
                {rover.active ? "Active" : "Mission Complete"}
              </span>
            </button>
          ))}
        </div>

        {currentRover && (
          <div className="rover-info">
            <span className="info-badge">
              Landed: {new Date(currentRover.landingDate).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </span>
          </div>
        )}

        {loading ? (
          <Loader message={`Receiving transmission from ${currentRover?.displayName}...`} />
        ) : error ? (
          <div className="error-message">
            <p>{error}</p>
            <button onClick={fetchPhotos} className="retry-btn">
              Try Again
            </button>
          </div>
        ) : photos.length === 0 ? (
          <div className="no-photos">
            <p>No recent photos available from this rover.</p>
          </div>
        ) : (
          <>
            <div className="photo-stats">
              <span>Showing {photos.length} latest photos</span>
              {photos[0] && (
                <span>Earth Date: {photos[0].earth_date}</span>
              )}
            </div>
            <div className="mars-gallery">
              {photos.map((photo) => (
                <div
                  key={photo.id}
                  className="mars-photo-card"
                  onClick={() => setSelectedPhoto(photo)}
                >
                  <img src={photo.img_src} alt={`Mars - ${photo.camera.full_name}`} />
                  <div className="photo-overlay">
                    <span className="camera-name">{photo.camera.name}</span>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {selectedPhoto && (
          <div className="photo-modal" onClick={() => setSelectedPhoto(null)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <button className="close-btn" onClick={() => setSelectedPhoto(null)}>
                &times;
              </button>
              <img src={selectedPhoto.img_src} alt={selectedPhoto.camera.full_name} />
              <div className="modal-info">
                <h3>{selectedPhoto.camera.full_name}</h3>
                <div className="info-grid">
                  <div className="info-item">
                    <span className="label">Rover</span>
                    <span className="value">{selectedPhoto.rover.name}</span>
                  </div>
                  <div className="info-item">
                    <span className="label">Earth Date</span>
                    <span className="value">{selectedPhoto.earth_date}</span>
                  </div>
                  <div className="info-item">
                    <span className="label">Sol</span>
                    <span className="value">{selectedPhoto.sol}</span>
                  </div>
                  <div className="info-item">
                    <span className="label">Camera</span>
                    <span className="value">{selectedPhoto.camera.name}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
