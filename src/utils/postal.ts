import type { FormEvent } from "react";

type Place = { city: string | null; region: string | null };
const cache = new Map<string, Promise<Place | null>>();

// Same shapes the server accepts. The UK is skipped: no free source gives the postal town.
const formats: Record<string, RegExp> = {
  US: /^\d{5}(?:-\d{4})?$/,
  CA: /^[A-Za-z]\d[A-Za-z] ?\d[A-Za-z]\d$/,
};

function lookup(country: string, code: string): Promise<Place | null> {
  const key = `${country}:${country === "US" ? code.slice(0, 5) : code.replace(/\s/g, "").slice(0, 3).toUpperCase()}`;
  let found = cache.get(key);
  if (!found) {
    found = fetch(`/api/postal-lookup?country=${country}&code=${encodeURIComponent(code)}`)
      .then((r) => (r.ok ? (r.json() as Promise<Place>) : null))
      .catch(() => null);
    cache.set(key, found);
    // Don't remember failures, so a blip doesn't disable autofill for the session.
    void found.then((place) => place || cache.delete(key));
  }
  return found;
}

type Names = { country: string; postal: string; city: string; region: string };

/** Fills city and state/province from the form's postal code, never overwriting what the shopper typed. */
async function autofill(form: HTMLFormElement, names: Names) {
  const field = (name: string) => form.elements.namedItem(name) as HTMLInputElement | HTMLSelectElement | null;
  const country = field(names.country)?.value ?? "";
  const postal = field(names.postal)?.value.trim() ?? "";
  if (!formats[country]?.test(postal)) return;
  const place = await lookup(country, postal);
  // The shopper may have kept typing while we waited.
  if (!place || field(names.postal)?.value.trim() !== postal || field(names.country)?.value !== country) return;
  for (const [name, value] of [[names.city, place.city], [names.region, place.region]] as const) {
    const input = field(name);
    if (input && value && input.dataset.edited !== "1") input.value = value;
  }
}

/** Handlers to spread onto a <form>. `names` are the input names used by that form. */
export function postalAutofill(names: Names) {
  return {
    onInput(event: FormEvent<HTMLFormElement>) {
      const target = event.target as HTMLInputElement;
      if (target.name === names.city || target.name === names.region) target.dataset.edited = "1";
      else if (target.name === names.postal) void autofill(event.currentTarget, names);
    },
    onChange(event: FormEvent<HTMLFormElement>) {
      if ((event.target as HTMLInputElement).name === names.country) void autofill(event.currentTarget, names);
    },
    onBlur(event: FormEvent<HTMLFormElement>) {
      if ((event.target as HTMLInputElement).name === names.postal) void autofill(event.currentTarget, names);
    },
  };
}
