const NASA_API_KEY = process.env.REACT_APP_NASA_API_KEY;
const NASA_APOD_URL = process.env.REACT_APP_API_ENDPOINT;

export async function fetchApod(date) {
  const url = `${NASA_APOD_URL}${NASA_API_KEY}&date=${date}&thumbs=true`;
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Error! status: ${response.status}`);
  }
  return response.json();
}

export async function fetchNeoFeed(date) {
  const url = `https://api.nasa.gov/neo/rest/v1/feed?start_date=${date}&end_date=${date}&api_key=${NASA_API_KEY}`;
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Error! status: ${response.status}`);
  }
  const result = await response.json();
  const objects = result.near_earth_objects?.[date] || [];

  return objects
    .map((neo) => {
      const approach = neo.close_approach_data?.[0];
      return {
        id: neo.id,
        name: neo.name,
        jplUrl: neo.nasa_jpl_url,
        isHazardous: neo.is_potentially_hazardous_asteroid,
        diameterMinM: neo.estimated_diameter?.meters?.estimated_diameter_min,
        diameterMaxM: neo.estimated_diameter?.meters?.estimated_diameter_max,
        missDistanceKm: approach ? Number(approach.miss_distance?.kilometers) : null,
        velocityKph: approach ? Number(approach.relative_velocity?.kilometers_per_hour) : null,
      };
    })
    .sort((a, b) => (a.missDistanceKm || 0) - (b.missDistanceKm || 0));
}

// NASA moved EPIC off the api.nasa.gov gateway to its own dedicated host —
// the old api.nasa.gov/EPIC/... path now redirects to a broken URL. The new
// host serves both the JSON listing and the archive images directly, no key
// needed (confirmed live 2026-07-22).
const EPIC_HOST = "https://epic.gsfc.nasa.gov";

export async function fetchEpicImages() {
  const response = await fetch(`${EPIC_HOST}/api/natural`);
  if (!response.ok) {
    throw new Error(`Error! status: ${response.status}`);
  }
  const result = await response.json();

  return result.map((item) => {
    const [datePart] = item.date.split(" ");
    const [year, month, day] = datePart.split("-");
    return {
      identifier: item.identifier,
      caption: item.caption,
      date: item.date,
      imageUrl: `${EPIC_HOST}/archive/natural/${year}/${month}/${day}/png/${item.image}.png`,
    };
  });
}
