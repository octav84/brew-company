"use server";

import {
  BOOKING_WINDOW_DAYS,
  MAX_PARTY,
  addDays,
  formatDate,
  isValidDateString,
  londonToday,
  slotsFor,
} from "@/lib/hours";

export type ReserveField = "name" | "party" | "date" | "time";

export type ReserveState =
  | { status: "idle" }
  | { status: "error"; errors: Partial<Record<ReserveField, string>>; values: Record<ReserveField, string> }
  | { status: "success"; message: string };

/**
 * Validates a table reservation. Nothing is stored yet: a valid request
 * returns a confirmation message, an invalid one returns per-field errors.
 */
export async function reserveTable(_prev: ReserveState, formData: FormData): Promise<ReserveState> {
  const values: Record<ReserveField, string> = {
    name: String(formData.get("name") ?? "").trim(),
    party: String(formData.get("party") ?? ""),
    date: String(formData.get("date") ?? ""),
    time: String(formData.get("time") ?? ""),
  };
  const errors: Partial<Record<ReserveField, string>> = {};

  if (values.name.length < 2) errors.name = "Enter the name for the booking (at least 2 characters).";
  else if (values.name.length > 60) errors.name = "Keep the name under 60 characters.";

  const party = Number(values.party);
  if (!Number.isInteger(party) || party < 1) errors.party = "Choose how many people are coming.";
  else if (party > MAX_PARTY) errors.party = `We can book up to ${MAX_PARTY} people online. For larger groups, call us on 020 7946 0321.`;

  const today = londonToday();
  const lastDay = addDays(today, BOOKING_WINDOW_DAYS);
  if (!isValidDateString(values.date)) errors.date = "Choose a date.";
  else if (values.date < today) errors.date = "That date has passed. Choose today or a later date.";
  else if (values.date > lastDay) errors.date = `We take bookings up to ${BOOKING_WINDOW_DAYS} days ahead. Choose an earlier date.`;

  if (!errors.date) {
    const slots = slotsFor(values.date);
    if (!values.time) errors.time = "Choose a time.";
    else if (!slots.includes(values.time)) {
      errors.time =
        slots.length === 0
          ? "There are no times left on this date. Choose another day."
          : `Choose a time between ${slots[0]} and ${slots[slots.length - 1]}, on the hour or half hour.`;
    }
  }

  if (Object.keys(errors).length > 0) return { status: "error", errors, values };

  return {
    status: "success",
    message: `Request noted: a table for ${party} on ${formatDate(values.date)} at ${values.time}.`,
  };
}
