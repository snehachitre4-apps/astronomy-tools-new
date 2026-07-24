import React from "react";
import "./styling.css";

const Image = ({ data }) => {
  return (
    <div className="apod-result-container">
      <h2 className="apod-title">{data.title}</h2>
      
      <div className="apod-media-wrapper">
        {data.media_type === "image" ? (
          <img 
            src={data.url} 
            alt={data.title} 
            className="apod-main-image" 
          />
        ) : (
          <iframe
            title="space-video"
            src={data.url}
            frameBorder="0"
            gesture="media"
            allow="encrypted-media"
            allowFullScreen
            className="apod-video"
          />
        )}
      </div>

      <div className="apod-info">
        <p className="apod-date"><strong>Date:</strong> {data.date}</p>
        <p className="apod-explanation">{data.explanation}</p>
        {data.copyright && (
          <p className="apod-copyright">© {data.copyright}</p>
        )}
        {data.sourceUrl && (
          <a
            href={data.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="apod-source-link"
          >
            Read full article →
          </a>
        )}
      </div>
    </div>
  );
};

export default Image;