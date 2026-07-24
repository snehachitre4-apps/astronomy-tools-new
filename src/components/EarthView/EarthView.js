import React, { useState, useEffect } from "react";
import Card from "../common/Card";
import LoadingSpinner from "../common/LoadingSpinner";
import ErrorBadge from "../common/ErrorBadge";
import { fetchEpicImages } from "../../api/nasaClient";
import "./earthView.css";

export default function EarthView() {
  const [images, setImages] = useState(null);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [err, setErr] = useState("");

  useEffect(() => {
    fetchEpicImages()
      .then((result) => {
        setImages(result);
        setSelectedIndex(Math.floor(result.length / 2));
      })
      .catch((error) => setErr(error.message))
      .finally(() => setIsLoading(false));
  }, []);

  const selected = images?.[selectedIndex];

  return (
    <div className="apod-main-layout">
      <Card wide>
        <h3>Earth From a Million Miles Away</h3>
        <p className="sub-text">
          Real, recent full-disk images of Earth from NASA's EPIC camera aboard the DSCOVR satellite.
        </p>

        <ErrorBadge message={err} />

        {isLoading ? (
          <LoadingSpinner label="Downlinking imagery..." />
        ) : (
          images &&
          images.length > 0 && (
            <div className="earth-view-layout">
              <img
                src={selected.imageUrl}
                alt={selected.caption}
                className="earth-view-image"
              />
              <p className="earth-view-caption">{selected.caption}</p>
              <p className="sub-text">{selected.date} UTC</p>

              <div className="earth-view-thumbs">
                {images.map((img, index) => (
                  <button
                    key={img.identifier}
                    className={
                      index === selectedIndex
                        ? "earth-thumb earth-thumb--active"
                        : "earth-thumb"
                    }
                    onClick={() => setSelectedIndex(index)}
                  >
                    <img src={img.imageUrl} alt="" />
                  </button>
                ))}
              </div>
            </div>
          )
        )}
      </Card>
    </div>
  );
}
