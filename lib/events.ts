import type { PlateTone } from "@/components/ui/plate";
import { addDays, dayOfWeek, londonMinutesNow, londonToday } from "./hours";

export type CafeEvent = {
  slug: string;
  title: string;
  description: string;
  /** 0 = Sunday … 6 = Saturday */
  weekday: number;
  start: string;
  end: string;
  image: string;
  imageAlt: string;
  /** Plate tone (style guide §2 map). */
  tone: PlateTone;
};

export type EventOccurrence = CafeEvent & { date: string };

export const EVENTS: CafeEvent[] = [
  {
    slug: "open-mic-night",
    title: "Open Mic Night",
    description:
      "Songs, poems and the odd stand-up set. Sign up at the counter from 18:30 for a ten-minute slot, or just come and listen. Free entry.",
    weekday: 5,
    start: "19:30",
    end: "21:30",
    image: "/images/events/open-mic-night.jpg",
    imageAlt: "A man playing an acoustic guitar by the window of a small café",
    tone: "roast",
  },
  {
    slug: "coffee-tasting",
    title: "Coffee Tasting",
    description:
      "Taste three single-origin coffees side by side with our head roaster and learn what makes each one different. Twelve seats, £8 including a bag of beans to take home.",
    weekday: 2,
    start: "09:30",
    end: "10:30",
    image: "/images/events/coffee-tasting.jpg",
    imageAlt: "Cupping bowls and tasting spoons laid out on a wooden table",
    tone: "mustard",
  },
];

const toMinutes = (hhmm: string) => Number(hhmm.slice(0, 2)) * 60 + Number(hhmm.slice(3, 5));

/** The next `count` event dates from now (London time), skipping any that have already ended today. */
export function getUpcomingEvents(count: number, now: Date = new Date()): EventOccurrence[] {
  const today = londonToday(now);
  const minutesNow = londonMinutesNow(now);
  const out: EventOccurrence[] = [];
  for (let d = 0; out.length < count && d < 60; d++) {
    const date = addDays(today, d);
    for (const event of EVENTS) {
      if (dayOfWeek(date) !== event.weekday) continue;
      if (d === 0 && toMinutes(event.end) <= minutesNow) continue;
      out.push({ ...event, date });
    }
  }
  return out.slice(0, count);
}
