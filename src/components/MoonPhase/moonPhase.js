const SYNODIC_MONTH_DAYS = 29.53058867;
// A known new moon reference epoch (Jan 6, 2000, 18:14 UTC).
const KNOWN_NEW_MOON = Date.UTC(2000, 0, 6, 18, 14, 0);

const PHASES = [
  { name: "New Moon", emoji: "🌑" },
  { name: "Waxing Crescent", emoji: "🌒" },
  { name: "First Quarter", emoji: "🌓" },
  { name: "Waxing Gibbous", emoji: "🌔" },
  { name: "Full Moon", emoji: "🌕" },
  { name: "Waning Gibbous", emoji: "🌖" },
  { name: "Last Quarter", emoji: "🌗" },
  { name: "Waning Crescent", emoji: "🌘" },
];

export function getMoonPhase(date) {
  const diffDays = (date.getTime() - KNOWN_NEW_MOON) / 86400000;
  const age = ((diffDays % SYNODIC_MONTH_DAYS) + SYNODIC_MONTH_DAYS) % SYNODIC_MONTH_DAYS;
  const fraction = age / SYNODIC_MONTH_DAYS;
  const illumination = (1 - Math.cos(2 * Math.PI * fraction)) / 2;

  const phaseIndex = Math.floor(fraction * 8 + 0.5) % 8;
  const { name, emoji } = PHASES[phaseIndex];

  return {
    ageDays: age,
    fraction,
    illuminationPct: Math.round(illumination * 100),
    name,
    emoji,
  };
}
