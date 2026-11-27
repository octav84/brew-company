/**
 * Opening hours and reservation slots for Brew & Co.
 * Pure functions, shared by the reservation form (client) and the server action.
 * All dates are "YYYY-MM-DD" strings in Europe/London; times are "HH:MM".
 */

export const TIME_ZONE = "Europe/London";
export const MAX_PARTY = 10;
export const BOOKING_WINDOW_DAYS = 60;
const SLOT_MINUTES = 30;
/** Last booking starts this long before closing. */
const LAST_BOOKING_BEFORE_CLOSE = 60;

type Hours = { open: string; close: string };

/** Index = day of week, 0 = Sunday. Fridays stay open late for Open Mic Night. */
export const OPENING_HOURS: Hours[] = [
  { open: "08:30", close: "17:00" }, // Sun
  { open: "07:30", close: "18:00" }, // Mon
  { open: "07:30", close: "18:00" }, // Tue
  { open: "07:30", close: "18:00" }, // Wed
  { open: "07:30", close: "18:00" }, // Thu
  { open: "07:30", close: "22:00" }, // Fri
  { open: "08:30", close: "17:00" }, // Sat
];

const range = (day: number) => `${OPENING_HOURS[day].open} to ${OPENING_HOURS[day].close}`;

/** Footer summary, built from OPENING_HOURS so it can never disagree with the booking slots. */
export const HOURS_SUMMARY = [
  { days: "Monday to Thursday", hours: range(1) },
  { days: "Friday", hours: range(5) },
  { days: "Saturday and Sunday", hours: range(6) },
];

const toMinutes = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
};
const toHHMM = (mins: number) => `${String(Math.floor(mins / 60)).padStart(2, "0")}:${String(mins % 60).padStart(2, "0")}`;

/** Today's date in London as YYYY-MM-DD. */
export function londonToday(now: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: TIME_ZONE }).format(now);
}

/** Current London time as minutes since midnight. */
export function londonMinutesNow(now: Date = new Date()): number {
  const parts = new Intl.DateTimeFormat("en-GB", { timeZone: TIME_ZONE, hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(now);
  const get = (type: string) => Number(parts.find((p) => p.type === type)?.value ?? 0);
  return get("hour") * 60 + get("minute");
}

/** Adds days to a YYYY-MM-DD string (calendar arithmetic, time-zone free). */
export function addDays(date: string, days: number): string {
  const d = new Date(`${date}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

export function isValidDateString(date: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return false;
  const d = new Date(`${date}T12:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === date;
}

export function dayOfWeek(date: string): number {
  return new Date(`${date}T12:00:00Z`).getUTCDay();
}

/**
 * Bookable start times for a date. For today, only slots still in the future.
 * Returns [] for invalid dates.
 */
export function slotsFor(date: string, now: Date = new Date()): string[] {
  if (!isValidDateString(date)) return [];
  const { open, close } = OPENING_HOURS[dayOfWeek(date)];
  const first = toMinutes(open);
  const last = toMinutes(close) - LAST_BOOKING_BEFORE_CLOSE;
  const earliest = date === londonToday(now) ? londonMinutesNow(now) + SLOT_MINUTES : 0;
  const slots: string[] = [];
  for (let m = first; m <= last; m += SLOT_MINUTES) {
    if (m >= earliest) slots.push(toHHMM(m));
  }
  return slots;
}

/** UK long date, e.g. "Friday 5 December". Used for every date shown on the site. */
export function formatDate(date: string): string {
  return new Intl.DateTimeFormat("en-GB", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" }).format(
    new Date(`${date}T12:00:00Z`),
  );
}
