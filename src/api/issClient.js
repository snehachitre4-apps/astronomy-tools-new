// Live ISS position — wheretheiss.at is a free, keyless, CORS-enabled API
// mirroring NASA/NORAD tracking data, no signup required.
const ISS_URL = "https://api.wheretheiss.at/v1/satellites/25544";

export async function fetchIssPosition() {
  const response = await fetch(ISS_URL);
  if (!response.ok) {
    throw new Error(`Status: ${response.status}`);
  }
  const result = await response.json();

  return {
    latitude: result.latitude,
    longitude: result.longitude,
    altitude: result.altitude,
    velocity: result.velocity,
    visibility: result.visibility,
    daynight: result.daynight,
    timestamp: result.timestamp,
  };
}
