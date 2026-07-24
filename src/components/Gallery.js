import React from 'react';
import { Carousel } from 'react-responsive-carousel';
import "react-responsive-carousel/lib/styles/carousel.min.css"; 
import "./styling.css";

export default function Gallery({ data }) {
  // Guard clause: if data or photos are missing, show a message
  if (!data || !data.photos || data.photos.length === 0) {
    return <div className="no-data">No photos found for this date.</div>;
  }

  return (
    <div className="mars-gallery-container">
      <Carousel 
        autoPlay={false}
        infiniteLoop={true}
        showArrows={true}
        showIndicators={true}
        showThumbs={true}
        useKeyboardArrows={true}
        dynamicHeight={true}
        className="mars-carousel"
      >
        {data.photos.map((photo) => (
          <div key={photo.id} className="carousel-slide">
            <img 
              src={photo.img_src} 
              alt={`Mars Rover - ${photo.camera.full_name}`} 
            />
            <div className="legend">
              <p>{photo.camera.full_name}</p>
              <p>Sol: {photo.sol} | Date: {photo.earth_date}</p>
            </div>
          </div>
        ))}
      </Carousel>
    </div>
  );
}