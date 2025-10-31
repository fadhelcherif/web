/** @format */


export function metersToKilometers(visibilityInMeters: number): string {
  // OpenWeather often reports 10000m as "max" visibility. Show a plus for clarity.
  if (visibilityInMeters >= 10000) {
    return "10+ km";
  }
  const visibilityInKilometers = visibilityInMeters / 1000;
  // Keep one decimal to avoid everything rounding to 10 km
  return visibilityInKilometers.toFixed(1) + " km";
}