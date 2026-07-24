import React from "react";

export default function LoadingSpinner({ label = "Loading..." }) {
  return (
    <div className="loader-container">
      <div className="spinner"></div>
      <p className="loading-text">{label}</p>
    </div>
  );
}
