import towns from "../data/towns.json";
import trips from "../data/trips.json";

export interface Town {
  slug: string;
  name: string;
  lat: number;
  lng: number;
}

export interface Trip {
  slug: string;
  destination: string;
  distance_km: number;
  days: number;
  price_lkr: number;
  extra_km_rate_lkr: number;
  driver_fee_per_day_lkr: number;
  driver_fee_total_lkr: number;
}

export interface JoinedTrip extends Trip {
  town: Town;
  total_lkr: number;
}

const townBySlug = new Map<string, Town>((towns as Town[]).map((t) => [t.slug, t]));

const missing = (trips as Trip[])
  .filter((t) => !townBySlug.has(t.slug))
  .map((t) => t.destination);

if (missing.length) {
  throw new Error(
    `[trips.json] destination(s) missing from towns.json: ${missing.join(", ")}. ` +
      `Add matching entries (with lat/lng) to src/data/towns.json before building.`
  );
}

export function getOrigin(): Town {
  const origin = townBySlug.get("colombo");
  if (!origin) throw new Error('[towns.json] missing required "colombo" origin entry.');
  return origin;
}

export function getTowns(): Town[] {
  return towns as Town[];
}

export function getTrips(): JoinedTrip[] {
  return (trips as Trip[]).map((t) => ({
    ...t,
    town: townBySlug.get(t.slug)!,
    total_lkr: t.price_lkr + t.driver_fee_total_lkr,
  }));
}
