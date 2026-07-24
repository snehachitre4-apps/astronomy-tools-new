import React from "react";
import Card from "../common/Card";

export default function PlanetariumResults({ places }) {
  if (!places || places.length === 0) {
    return <p className="no-data">No planetariums or observatories found nearby.</p>;
  }

  return (
    <div className="planetarium-results">
      {places.map((place, index) => (
        <Card
          key={place.googleMapsUri || place.displayName?.text}
          wide
          className="planetarium-card"
          delay={index * 0.06}
        >
          <h4>{place.displayName?.text || "Unnamed location"}</h4>
          {place.formattedAddress && (
            <p className="planetarium-address">{place.formattedAddress}</p>
          )}
          {typeof place.rating === "number" && (
            <p className="planetarium-rating">⭐ {place.rating.toFixed(1)}</p>
          )}
          {place.googleMapsUri && (
            <a
              href={place.googleMapsUri}
              target="_blank"
              rel="noopener noreferrer"
              className="planetarium-map-link"
            >
              View on Google Maps →
            </a>
          )}
        </Card>
      ))}
    </div>
  );
}
