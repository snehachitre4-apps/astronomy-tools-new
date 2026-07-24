export function buildResourceLinks(city) {
  const query = city.trim();

  return [
    {
      label: "NASA Night Sky Network — Astronomy Club Finder",
      description:
        "NASA's official directory of amateur astronomy clubs across the US.",
      url: "https://nightsky.jpl.nasa.gov/club-search.cfm",
    },
    {
      label: "Astronomical League — Member Society Finder",
      description:
        "A federation of amateur astronomy clubs and societies across the US.",
      url: "https://www.astroleague.org/societies",
    },
    {
      label: `Search: astronomy clubs near "${query}"`,
      description: "Web search for local astronomy clubs and societies.",
      url: `https://www.google.com/search?q=${encodeURIComponent(
        `astronomy club near ${query}`
      )}`,
    },
    {
      label: `Search: astronomy classes near "${query}"`,
      description: "Web search for local astronomy classes and workshops.",
      url: `https://www.google.com/search?q=${encodeURIComponent(
        `astronomy classes near ${query}`
      )}`,
    },
    {
      label: `Search: planetarium shows & events near "${query}"`,
      description: "Web search for planetarium shows and stargazing events.",
      url: `https://www.google.com/search?q=${encodeURIComponent(
        `planetarium shows and events near ${query}`
      )}`,
    },
  ];
}
