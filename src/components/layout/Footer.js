import React from "react";
import "./layout.css";

export default function Footer() {
  return (
    <footer className="footer">
      <h6>
        NASA Open API Explorer —{" "}
        <span>Data provided by NASA Jet Propulsion Laboratory</span>
      </h6>
      <p className="footer-copyright">
        &copy; {new Date().getFullYear()} Sneha Chitre
      </p>
    </footer>
  );
}
