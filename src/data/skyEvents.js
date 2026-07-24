// Meteor showers recur on roughly the same calendar dates every year (Earth
// crossing the same debris trail), so these peak dates are stable facts, not
// per-year predictions.
export const meteorShowers = [
  { name: "Quadrantids", peak: "Jan 3–4", radiant: "Boötes", rate: "~120/hr" },
  { name: "Lyrids", peak: "Apr 22–23", radiant: "Lyra", rate: "~18/hr" },
  { name: "Eta Aquariids", peak: "May 5–6", radiant: "Aquarius", rate: "~50/hr" },
  { name: "Delta Aquariids", peak: "Jul 29–30", radiant: "Aquarius", rate: "~20/hr" },
  { name: "Perseids", peak: "Aug 12–13", radiant: "Perseus", rate: "~100/hr" },
  { name: "Orionids", peak: "Oct 21–22", radiant: "Orion", rate: "~20/hr" },
  { name: "Taurids", peak: "Nov 5–12", radiant: "Taurus", rate: "~5–10/hr" },
  { name: "Leonids", peak: "Nov 17–18", radiant: "Leo", rate: "~15/hr" },
  { name: "Geminids", peak: "Dec 13–14", radiant: "Gemini", rate: "~120/hr" },
  { name: "Ursids", peak: "Dec 22–23", radiant: "Ursa Minor", rate: "~10/hr" },
];

// Verified against timeanddate.com / moontracks.com eclipse calendars.
export const upcomingEclipses = [
  { date: "2026-08-12", type: "Total Solar Eclipse", note: "Path of totality crosses Greenland, Iceland, and northern Spain." },
  { date: "2026-08-28", type: "Partial Lunar Eclipse", note: "Visible across the Americas, Europe, and Africa." },
  { date: "2027-02-06", type: "Annular Solar Eclipse" },
  { date: "2027-02-20", type: "Penumbral Lunar Eclipse" },
  { date: "2027-07-18", type: "Penumbral Lunar Eclipse" },
  { date: "2027-08-02", type: "Total Solar Eclipse" },
];
