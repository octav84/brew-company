import { cacheLife } from "next/cache";
import { Button } from "@/components/ui/button";
import { EventCard } from "@/components/ui/event-card";
import { Hero } from "@/components/ui/hero";
import { ProductCard } from "@/components/ui/product-card";
import { ReserveButton } from "@/components/ui/reserve";
import { getUpcomingEvents } from "@/lib/events";
import { getPopular, toneFor } from "@/lib/menu";

export default function Home() {
  const popular = getPopular();

  return (
    <main>
      <Hero
        variant="photo"
        headline="Slow mornings and good coffee in Bermondsey"
        lede="Specialty coffee roasted in small batches, pastries baked before sunrise and light lunches made to order, under a railway arch in south-east London."
        actions={
          <>
            <ReserveButton size="lg" />
            <Button href="/menu" variant="secondary" size="lg">
              See the menu
            </Button>
          </>
        }
        art={{ src: "/images/hero.jpg", alt: "Milk being poured into a cappuccino, forming a latte-art leaf" }}
      />

      <section aria-labelledby="popular-heading" className="bg-surface-hero">
        <div className="mx-auto max-w-page px-6 py-16 lg:px-12 lg:py-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 id="popular-heading" className="text-heading font-bold text-ink">
              Popular right now
            </h2>
            <Button href="/menu" variant="ghost">
              See the full menu
            </Button>
          </div>
          <ul className="mt-10 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            {popular.map((item) => (
              <li key={item.slug}>
                <ProductCard
                  href={`/menu#${item.slug}`}
                  name={item.name}
                  amountMinor={item.priceMinor}
                  tone={toneFor(item.category)}
                  photo={{ src: item.image, alt: "" }}
                />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="events-heading" className="bg-surface">
        <div className="mx-auto max-w-page px-6 py-16 lg:px-12 lg:py-20">
          <h2 id="events-heading" className="text-heading font-bold text-ink">
            What&apos;s on
          </h2>
          <p className="mt-3 max-w-prose text-body text-ink-muted">
            Open Mic Night every Friday evening is free to drop in on. The Tuesday coffee tasting has twelve seats, so ask
            at the counter to save one.
          </p>
          <UpcomingEvents />
        </div>
      </section>
    </main>
  );
}

/** Depends on today's date, so it's cached for an hour rather than frozen at build time. */
async function UpcomingEvents() {
  "use cache";
  cacheLife("hours");
  const events = getUpcomingEvents(4);
  return (
    <ul className="mt-10 grid gap-10 md:grid-cols-2">
      {events.map((event) => (
        <li key={`${event.slug}-${event.date}`}>
          <EventCard
            title={event.title}
            date={event.date}
            start={event.start}
            end={event.end}
            description={event.description}
            photo={{ src: event.image, alt: event.imageAlt }}
            tone={event.tone}
          />
        </li>
      ))}
    </ul>
  );
}
