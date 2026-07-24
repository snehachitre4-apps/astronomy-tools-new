import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Card from "../components/common/Card";

const TOOLS = [
  {
    to: "/apod",
    icon: "🌌",
    title: "Astronomy Picture of the Day",
    description: "Browse NASA's daily image or video, with the science behind it.",
  },
  {
    to: "/mars-rovers",
    icon: "🔴",
    title: "Mars Rover Photos",
    description: "Explore imagery captured by Curiosity and Perseverance.",
  },
  {
    to: "/planetariums",
    icon: "🪐",
    title: "Planetarium Finder",
    description: "Search for planetariums and observatories near any city.",
  },
  {
    to: "/local-resources",
    icon: "🔭",
    title: "Local Astronomy Resources",
    description: "Find astronomy clubs and classes near you.",
  },
  {
    to: "/trivia",
    icon: "✨",
    title: "Astronomy Trivia",
    description: "Test your knowledge with a quick space trivia quiz.",
  },
  {
    to: "/iss-tracker",
    icon: "🛰️",
    title: "Live ISS Tracker",
    description: "See the International Space Station's real-time position.",
  },
  {
    to: "/near-earth-objects",
    icon: "☄️",
    title: "Near-Earth Objects",
    description: "Track asteroids making their closest approach to Earth today.",
  },
  {
    to: "/earth-view",
    icon: "🌍",
    title: "Earth From Space",
    description: "Real, recent full-disk images of Earth from NASA's EPIC camera.",
  },
  {
    to: "/moon-phase",
    icon: "🌗",
    title: "Moon Phase Calculator",
    description: "Check the Moon's phase and illumination for any date.",
  },
  {
    to: "/sky-events",
    icon: "📅",
    title: "Sky Events Calendar",
    description: "Meteor shower peaks and upcoming eclipses.",
  },
];

export default function HomePage() {
  return (
    <div className="home-page-bg">
      <motion.div
        className="page-hero"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
      >
        <h1>Astronomy Tools</h1>
        <p className="tagline">A compilation of tools for exploring the cosmos.</p>
      </motion.div>

      <div className="home-grid">
        {TOOLS.map((tool, index) => (
          <Link key={tool.to} to={tool.to} className="home-tool-link">
            <motion.div whileHover={{ y: -6 }} transition={{ duration: 0.2 }}>
              <Card className="home-tool-card" delay={index * 0.07}>
                <div className="home-tool-icon">{tool.icon}</div>
                <h3>{tool.title}</h3>
                <p>{tool.description}</p>
              </Card>
            </motion.div>
          </Link>
        ))}
      </div>
    </div>
  );
}
