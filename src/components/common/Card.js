import React from "react";
import { motion } from "framer-motion";

export default function Card({ wide = false, className = "", delay = 0, children }) {
  const classes = ["card", wide && "card--wide", className]
    .filter(Boolean)
    .join(" ");
  return (
    <motion.div
      className={classes}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: "easeOut", delay }}
    >
      {children}
    </motion.div>
  );
}
