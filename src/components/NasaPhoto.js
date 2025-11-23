import React, { useState, useEffect } from "react";
import NavBar from "./NavBar";
import Loader from "./Loader";
import StarField from "./StarField";
import "./NasaPhoto.css";

const apiKey = process.env.REACT_APP_NASA_API_KEY;

export default function NasaPhoto() {
  const [photoData, setPhotoData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);

  useEffect(() => {
    fetchPhoto();
  }, []);

  async function fetchPhoto() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(
        `https://api.nasa.gov/planetary/apod?api_key=${apiKey}`
      );
      if (!res.ok) throw new Error("Failed to fetch");
      const data = await res.json();
      setPhotoData(data);
    } catch (err) {
      setError("Unable to fetch today's photo. Please try again later.");
    }
    setLoading(false);
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  if (loading) {
    return (
      <>
        <StarField />
        <NavBar />
        <Loader message="Fetching today's cosmic wonder..." />
      </>
    );
  }

  if (error) {
    return (
      <>
        <StarField />
        <NavBar />
        <div className="apod-error">
          <div className="error-icon">&#128752;</div>
          <h2>Houston, we have a problem</h2>
          <p>{error}</p>
          <button onClick={fetchPhoto} className="retry-btn">
            Try Again
          </button>
        </div>
      </>
    );
  }

  return (
    <>
      <StarField />
      <NavBar />
      <div className="apod-page">
        <header className="apod-header">
          <div className="header-badge">Astronomy Picture of the Day</div>
          <h1>{photoData.title}</h1>
          <p className="apod-date">{formatDate(photoData.date)}</p>
        </header>

        <div className="apod-content">
          <div className="media-container">
            {photoData.media_type === "image" ? (
              <>
                <div className={`image-wrapper ${imageLoaded ? "loaded" : ""}`}>
                  <img
                    src={photoData.url}
                    alt={photoData.title}
                    onLoad={() => setImageLoaded(true)}
                    onClick={() => setFullscreen(true)}
                  />
                  <div className="image-overlay">
                    <span className="zoom-icon">&#128269;</span>
                    <span>Click to view full size</span>
                  </div>
                </div>
                {photoData.hdurl && (
                  <a
                    href={photoData.hdurl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hd-link"
                  >
                    <span>&#127775;</span> View HD Image
                  </a>
                )}
              </>
            ) : (
              <div className="video-wrapper">
                <iframe
                  title="space-video"
                  src={photoData.url}
                  frameBorder="0"
                  gesture="media"
                  allow="encrypted-media; fullscreen"
                  allowFullScreen
                />
              </div>
            )}
          </div>

          <div className="info-panel">
            <div className="explanation-card">
              <h2>About This Image</h2>
              <p className="explanation-text">{photoData.explanation}</p>
              {photoData.copyright && (
                <p className="copyright">
                  <span>&#169;</span> {photoData.copyright}
                </p>
              )}
            </div>

            <div className="share-section">
              <h3>Share This Discovery</h3>
              <div className="share-buttons">
                <a
                  href={`https://twitter.com/intent/tweet?text=Check out NASA's Astronomy Picture of the Day: ${photoData.title}&url=${window.location.href}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="share-btn twitter"
                >
                  Share on Twitter
                </a>
                <button
                  className="share-btn copy"
                  onClick={() => {
                    navigator.clipboard.writeText(window.location.href);
                    alert("Link copied to clipboard!");
                  }}
                >
                  Copy Link
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {fullscreen && photoData.media_type === "image" && (
        <div className="fullscreen-modal" onClick={() => setFullscreen(false)}>
          <button className="close-fullscreen">&times;</button>
          <img src={photoData.hdurl || photoData.url} alt={photoData.title} />
        </div>
      )}
    </>
  );
}
