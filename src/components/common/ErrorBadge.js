import React from "react";

export default function ErrorBadge({ message }) {
  if (!message) return null;
  return <div className="error-badge">⚠️ {message}</div>;
}
