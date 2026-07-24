import React, { useState } from "react";
import Card from "../common/Card";
import Button from "../common/Button";
import LoadingSpinner from "../common/LoadingSpinner";
import ErrorBadge from "../common/ErrorBadge";
import PlanetariumResults from "./PlanetariumResults";
import { searchPlanetariums } from "../../api/placesClient";
import "./planetariumFinder.css";

export default function PlanetariumFinder() {
  const [city, setCity] = useState("");
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [err, setErr] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!city.trim()) return;

    setIsLoading(true);
    setErr("");

    try {
      const places = await searchPlanetariums(city.trim());
      setData(places);
    } catch (error) {
      setErr(error.message);
      setData(null);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="apod-main-layout">
      <Card>
        <h3>Planetarium & Observatory Finder</h3>
        <p className="sub-text">
          Search for planetariums and observatories near any city.
        </p>

        <form className="input-group" onSubmit={handleSubmit}>
          <input
            type="text"
            className="text-input"
            placeholder="e.g. Chicago, IL"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
          <Button type="submit" disabled={isLoading || !city.trim()}>
            {isLoading ? "Searching..." : "Search"}
          </Button>
        </form>

        <ErrorBadge message={err} />
      </Card>

      {isLoading ? (
        <LoadingSpinner label="Searching the skies..." />
      ) : (
        data && <PlanetariumResults places={data} />
      )}
    </div>
  );
}
