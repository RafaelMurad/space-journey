import React from "react";
import "./Loader.css";

export default function Loader({ message = "Traveling through space..." }) {
  return (
    <div className="loader-container">
      <div className="loader-content">
        <div className="orbit-loader">
          <div className="planet"></div>
          <div className="orbit orbit-1">
            <div className="moon moon-1"></div>
          </div>
          <div className="orbit orbit-2">
            <div className="moon moon-2"></div>
          </div>
          <div className="orbit orbit-3">
            <div className="moon moon-3"></div>
          </div>
        </div>
        <p className="loader-message">{message}</p>
        <div className="loader-dots">
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </div>
  );
}
