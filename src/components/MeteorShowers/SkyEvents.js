import React from "react";
import Card from "../common/Card";
import { meteorShowers, upcomingEclipses } from "../../data/skyEvents";
import "./skyEvents.css";

export default function SkyEvents() {
  const today = new Date().toISOString().slice(0, 10);
  const futureEclipses = upcomingEclipses.filter((e) => e.date >= today);

  return (
    <div className="apod-main-layout">
      <Card wide>
        <h3>Sky Events Calendar</h3>
        <p className="sub-text">Annual meteor showers and upcoming eclipses.</p>

        <h4 className="sky-events-section-title">☄️ Major Meteor Showers</h4>
        <div className="sky-events-grid">
          {meteorShowers.map((shower) => (
            <div key={shower.name} className="sky-event-card">
              <h5>{shower.name}</h5>
              <p className="sky-event-detail">Peak: {shower.peak}</p>
              <p className="sky-event-detail">Radiant: {shower.radiant}</p>
              <p className="sky-event-detail">Rate: {shower.rate}</p>
            </div>
          ))}
        </div>

        <h4 className="sky-events-section-title">🌘 Upcoming Eclipses</h4>
        <div className="sky-events-grid">
          {futureEclipses.map((eclipse) => (
            <div key={eclipse.date} className="sky-event-card">
              <h5>{eclipse.type}</h5>
              <p className="sky-event-detail">{eclipse.date}</p>
              {eclipse.note && <p className="sky-event-detail">{eclipse.note}</p>}
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
