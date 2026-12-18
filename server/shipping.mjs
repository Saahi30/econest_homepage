// Validation shared by checkout, saved addresses and profiles.
import { reject } from "./http.mjs";

export const postcodes = {
  US: /^\d{5}(?:-\d{4})?$/,
  GB: /^(?:GIR ?0AA|[A-Z]{1,2}\d[A-Z\d]? ?\d[A-Z]{2})$/i,
  CA: /^[A-Z]\d[A-Z] ?\d[A-Z]\d$/i,
};

export const validPhone = (value) =>
  /^\+?[\d ().-]{7,30}$/.test(value) && value.replace(/\D/g, "").length >= 7;

/** Optional phone: blank is allowed, anything else must look like a phone number. */
export function optionalPhone(value) {
  const phone = typeof value === "string" ? value.trim() : "";
  if (phone && !validPhone(phone)) reject(400, "Enter a valid phone number.");
  return phone;
}
