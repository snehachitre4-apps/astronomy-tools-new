import React, { useState } from "react";
import Card from "../common/Card";
import Button from "../common/Button";
import { buildResourceLinks } from "./resourceLinks";
import "./localResources.css";

export default function LocalResources() {
  const [city, setCity] = useState("");
  const [searchedCity, setSearchedCity] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!city.trim()) return;
    setSearchedCity(city.trim());
  };

  const links = searchedCity ? buildResourceLinks(searchedCity) : [];

  return (
    <div className="apod-main-layout">
      <Card>
        <h3>Find Astronomy Resources Near You</h3>
        <p className="sub-text">
          Enter a city to get direct links to astronomy club finders, class
          listings, and stargazing events.
        </p>

        <form className="input-group" onSubmit={handleSubmit}>
          <input
            type="text"
            className="text-input"
            placeholder="e.g. Seattle, WA"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
          <Button type="submit" disabled={!city.trim()}>
            Find Resources
          </Button>
        </form>
      </Card>

      {searchedCity && (
        <div className="resource-list">
          {links.map((link, index) => (
            <a
              key={link.url}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="resource-link"
            >
              <Card wide className="resource-card" delay={index * 0.06}>
                <h4>{link.label}</h4>
                <p>{link.description}</p>
              </Card>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
