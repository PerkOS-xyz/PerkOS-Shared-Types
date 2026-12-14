import { z } from "zod";

const seconds = z.iso.datetime();
const minutes = z.iso.datetime({ precision: -1 });

/** Keeps minute precision and previously accepted offset spelling in wire values. */
export function wireDateTime({ offset = false }: { offset?: boolean } = {}) {
  return z.string().refine((value) => {
    // Validate the date and time with Zod while keeping the original offset in the result.
    const utc = offset ? value.replace(/[+-]\d{2}:?\d{2}$/, "Z") : value;
    return seconds.safeParse(utc).success || minutes.safeParse(utc).success;
  }, { error: "Invalid datetime" });
}
