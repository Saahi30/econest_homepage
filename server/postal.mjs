// ZIP / postal-code lookup used to pre-fill city and state. Only the postal code leaves our server.
import { reject } from "./http.mjs";
import { postcodes } from "./shipping.mjs";
import { shippingCountries } from "../src/data/checkout.mjs";

const cache = new Map();
const maxCache = 2000;

async function fetchPlace(path) {
  try {
    const response = await fetch(`https://api.zippopotam.us/${path}`, { signal: AbortSignal.timeout(4000) });
    if (!response.ok) return null;
    return (await response.json())?.places?.[0] ?? null;
  } catch {
    return null;
  }
}

// US: city and state. Canada: the free data only has the first three characters and names a
// neighbourhood rather than a city, so only the province is filled. The UK has no free source for
// the Royal Mail postal town, so nothing is filled rather than guessing a wrong town.
async function lookup(country, code) {
  if (country === "US") {
    const place = await fetchPlace(`us/${code.slice(0, 5)}`);
    return place && { city: place["place name"], region: place["state abbreviation"] };
  }
  if (country === "CA") {
    const place = await fetchPlace(`ca/${code.replace(/\s/g, "").slice(0, 3)}`);
    return place && { city: null, region: place["state abbreviation"] };
  }
  return null;
}

export async function postalLookup(countryInput, codeInput) {
  const country = typeof countryInput === "string" ? countryInput.toUpperCase() : "";
  const code = typeof codeInput === "string" ? codeInput.trim().toUpperCase() : "";
  if (!shippingCountries.some((c) => c.code === country) || !postcodes[country].test(code))
    reject(400, "Check the country and postal code.");
  const key = `${country}:${country === "US" ? code.slice(0, 5) : code.replace(/\s/g, "").slice(0, 3)}`;
  if (!cache.has(key)) {
    const found = await lookup(country, code);
    if (!found) reject(404, "No match for that postal code.");
    if (cache.size >= maxCache) cache.delete(cache.keys().next().value);
    cache.set(key, found);
  }
  return cache.get(key);
}
