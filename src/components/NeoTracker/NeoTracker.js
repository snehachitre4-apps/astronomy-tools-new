import React, { useState, useEffect } from "react";
import Card from "../common/Card";
import LoadingSpinner from "../common/LoadingSpinner";
import ErrorBadge from "../common/ErrorBadge";
import { fetchNeoFeed } from "../../api/nasaClient";
import "./neoTracker.css";

function formatNumber(n) {
  if (n === null || n === undefined) return "—";
  return Math.round(n).toLocaleString();
}

export default function NeoTracker() {
  const [neos, setNeos] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [err, setErr] = useState("");

  useEffect(() => {
    const today = new Date().toISOString().slice(0, 10);
    fetchNeoFeed(today)
      .then(setNeos)
      .catch((error) => setErr(error.message))
      .finally(() => setIsLoading(false));
  }, []);

  return (
    <div className="apod-main-layout">
      <Card wide>
        <h3>Near-Earth Objects Today</h3>
        <p className="sub-text">
          Asteroids making their closest approach to Earth today, closest first.
        </p>

        <ErrorBadge message={err} />

        {isLoading ? (
          <LoadingSpinner label="Scanning for nearby asteroids..." />
        ) : (
          neos && (
            <div className="neo-list">
              {neos.length === 0 && <p className="no-data">No tracked objects today.</p>}
              {neos.map((neo) => (
                <div key={neo.id} className="neo-card">
                  <div className="neo-card-header">
                    <h4>{neo.name}</h4>
                    {neo.isHazardous && (
                      <span className="neo-hazard-badge">⚠️ Potentially Hazardous</span>
                    )}
                  </div>
                  <div className="neo-stats">
                    <div>
                      <span className="neo-stat-label">Diameter</span>
                      <span className="neo-stat-value">
                        {formatNumber(neo.diameterMinM)}–{formatNumber(neo.diameterMaxM)} m
                      </span>
                    </div>
                    <div>
                      <span className="neo-stat-label">Miss Distance</span>
                      <span className="neo-stat-value">{formatNumber(neo.missDistanceKm)} km</span>
                    </div>
                    <div>
                      <span className="neo-stat-label">Velocity</span>
                      <span className="neo-stat-value">{formatNumber(neo.velocityKph)} km/h</span>
                    </div>
                  </div>
                  <a
                    href={neo.jplUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="neo-jpl-link"
                  >
                    View on JPL →
                  </a>
                </div>
              ))}
            </div>
          )
        )}
      </Card>
    </div>
  );
}
