const PLACES_API_KEY = process.env.REACT_APP_GOOGLE_PLACES_API_KEY;
const PLACES_SEARCH_URL = "https://places.googleapis.com/v1/places:searchText";
const FIELD_MASK =
  "places.displayName,places.formattedAddress,places.rating,places.googleMapsUri";

export async function searchPlanetariums(city) {
  if (!PLACES_API_KEY) {
    throw new Error(
      "Missing Google Places API key. Set REACT_APP_GOOGLE_PLACES_API_KEY in your .env.local file."
    );
  }

  const response = await fetch(PLACES_SEARCH_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Goog-Api-Key": PLACES_API_KEY,
      "X-Goog-FieldMask": FIELD_MASK,
    },
    body: JSON.stringify({
      textQuery: `planetariums and observatories in ${city}`,
    }),
  });

  if (!response.ok) {
    throw new Error(`Places API error: ${response.status}`);
  }

  const result = await response.json();
  return result.places || [];
}
