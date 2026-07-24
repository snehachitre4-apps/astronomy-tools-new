import React, { useState, useEffect, useCallback } from "react";
import Card from "../common/Card";
import LoadingSpinner from "../common/LoadingSpinner";
import ErrorBadge from "../common/ErrorBadge";
import { fetchIssPosition } from "../../api/issClient";
import "./issTracker.css";

const POLL_INTERVAL_MS = 5000;

export default function IssTracker() {
  const [position, setPosition] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [err, setErr] = useState("");

  const loadPosition = useCallback(async () => {
    try {
      const result = await fetchIssPosition();
      setPosition(result);
      setErr("");
    } catch (error) {
      setErr(error.message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadPosition();
    const interval = setInterval(loadPosition, POLL_INTERVAL_MS);
    return () => clearInterval(interval);
  }, [loadPosition]);

  const mapSrc = position
    ? `https://www.openstreetmap.org/export/embed.html?bbox=${position.longitude - 25}%2C${
        position.latitude - 20
      }%2C${position.longitude + 25}%2C${position.latitude + 20}&marker=${position.latitude}%2C${
        position.longitude
      }&layer=mapnik`
    : null;

  return (
    <div className="apod-main-layout">
      <Card wide>
        <h3>Live ISS Tracker</h3>
        <p className="sub-text">
          The International Space Station's real-time position, updated every {POLL_INTERVAL_MS / 1000} seconds.
        </p>

        <ErrorBadge message={err} />

        {isLoading ? (
          <LoadingSpinner label="Acquiring signal..." />
        ) : (
          position && (
            <div className="iss-layout">
              <div className="iss-map-wrapper">
                <iframe
                  title="ISS current position map"
                  src={mapSrc}
                  className="iss-map"
                />
              </div>
              <div className="iss-stats">
                <div className="iss-stat">
                  <span className="iss-stat-label">Latitude</span>
                  <span className="iss-stat-value">{position.latitude.toFixed(2)}°</span>
                </div>
                <div className="iss-stat">
                  <span className="iss-stat-label">Longitude</span>
                  <span className="iss-stat-value">{position.longitude.toFixed(2)}°</span>
                </div>
                <div className="iss-stat">
                  <span className="iss-stat-label">Altitude</span>
                  <span className="iss-stat-value">{position.altitude.toFixed(1)} km</span>
                </div>
                <div className="iss-stat">
                  <span className="iss-stat-label">Velocity</span>
                  <span className="iss-stat-value">{position.velocity.toFixed(0)} km/h</span>
                </div>
                <div className="iss-stat">
                  <span className="iss-stat-label">Currently over</span>
                  <span className="iss-stat-value">
                    {position.daynight === "day" ? "☀️ Daylight" : "🌙 Night"} side
                  </span>
                </div>
              </div>
            </div>
          )
        )}
      </Card>
    </div>
  );
}
