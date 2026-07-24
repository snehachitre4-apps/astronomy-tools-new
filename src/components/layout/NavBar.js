import React from "react";
import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import "./layout.css";

const NAV_LINKS = [
  { to: "/", label: "Home", end: true },
  { to: "/apod", label: "Astronomy Picture" },
  { to: "/mars-rovers", label: "Mars Rovers" },
  { to: "/planetariums", label: "Planetariums" },
  { to: "/local-resources", label: "Local Resources" },
  { to: "/trivia", label: "Trivia" },
  { to: "/iss-tracker", label: "ISS Tracker" },
  { to: "/near-earth-objects", label: "Near-Earth Objects" },
  { to: "/earth-view", label: "Earth View" },
  { to: "/moon-phase", label: "Moon Phase" },
  { to: "/sky-events", label: "Sky Events" },
];

export default function NavBar() {
  return (
    <nav className="navbar">
      <NavLink to="/" className="navbar-brand" end>
        🔭 Astronomy Tools
      </NavLink>
      <div className="navbar-links">
        {NAV_LINKS.map(({ to, label, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              isActive ? "nav-link nav-link--active" : "nav-link"
            }
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <motion.div
                    layoutId="nav-active-pill"
                    className="nav-link-pill"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  />
                )}
                <span className="nav-link-label">{label}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
