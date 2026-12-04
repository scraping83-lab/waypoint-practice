// Naismith's rule: 30 minutes per mile plus 30 minutes per 1,000 ft of ascent.
export const MINUTES_PER_MILE = 30;
export const MINUTES_PER_1000FT = 30;

export function estimateMinutes({ distanceMi, gainFt }) {
  if (!(distanceMi > 0)) throw new Error("distanceMi must be positive");
  if (gainFt < 0) throw new Error("gainFt cannot be negative");
  return Math.round(distanceMi * MINUTES_PER_MILE + (gainFt / 1000) * MINUTES_PER_1000FT);
}

export function formatDuration(minutes) {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return h ? `${h}h ${m.toString().padStart(2, "0")}m` : `${m}m`;
}

export function describe(route) {
  return `${route.name}: ${route.distanceMi} mi, ${route.gainFt} ft, about ${formatDuration(estimateMinutes(route))} (${route.difficulty})`;
}
