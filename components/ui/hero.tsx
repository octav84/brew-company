import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";
import { cn } from "./cn";
import { Flourish } from "./flourish";
import { Plate, type PlateTone } from "./plate";

type HeroBase = {
  /** 3–8 words, sentence case, no single-word color accents. */
  headline: string;
  /** One or two sentences, ≤ 60 characters per line at desktop width. */
  lede: string;
  /** One primary <Button size="lg">, optionally followed by one secondary. */
  actions: ReactNode;
  art: { src: string | StaticImageData; alt: string };
  className?: string;
};

type PlateHero = HeroBase & {
  variant?: "plate";
  plateTone?: PlateTone;
  /** Vertical rail of <li><CategoryLink/></li> items beside the art. */
  rail?: ReactNode;
};

/** Full-bleed photograph behind the copy, darkened with an espresso scrim. */
type PhotoHero = HeroBase & { variant: "photo" };

export type HeroProps = PlateHero | PhotoHero;

/**
 * Page opener, in two variants:
 * - `plate`: copy left, cut-out art on a ringed roast plate, category rail at the edge.
 * - `photo`: copy over a full-bleed stock photo with an espresso scrim.
 * Either way it's the system's one orchestrated motion moment.
 */
export function Hero(props: HeroProps) {
  return props.variant === "photo" ? <PhotoHeroView {...props} /> : <PlateHeroView {...props} />;
}

function Copy({ headline, lede, actions, as = "h1" }: Pick<HeroBase, "headline" | "lede" | "actions"> & { as?: "h1" }) {
  const Heading = as;
  return (
    <>
      <Heading className="text-headline font-bold text-ink text-balance lg:text-display">{headline}</Heading>
      <p className="mt-6 text-lede text-ink-muted text-pretty">{lede}</p>
      <div className="mt-10 flex flex-wrap items-center gap-4">{actions}</div>
    </>
  );
}

function PhotoHeroView({ headline, lede, actions, art, className }: PhotoHero) {
  return (
    <section className={cn("on-photo relative isolate overflow-hidden bg-espresso", className)}>
      <Image
        src={art.src}
        alt={art.alt}
        fill
        preload
        sizes="100vw"
        className="-z-20 object-cover motion-safe:animate-hero-settle"
      />
      {/* Scrim: strongest behind the copy so foam text stays ≥ 4.5:1 whatever the photo does. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-t from-espresso/90 via-espresso/80 to-espresso/70 lg:bg-linear-to-r lg:from-espresso/90 lg:via-espresso/80 lg:via-60% lg:to-espresso/10"
      />
      <div className="mx-auto flex min-h-[34rem] max-w-page items-end px-6 pt-32 pb-16 lg:min-h-[40rem] lg:items-center lg:px-12 lg:py-28">
        <div className="max-w-prose">
          <Copy headline={headline} lede={lede} actions={actions} />
        </div>
      </div>
    </section>
  );
}

function PlateHeroView({ headline, lede, actions, art, plateTone = "roast", rail, className }: PlateHero) {
  return (
    <section className={cn("overflow-hidden bg-surface-hero", className)}>
      <div className="mx-auto grid max-w-page items-center gap-12 px-6 pt-12 pb-20 lg:grid-cols-[1fr_auto_auto] lg:gap-16 lg:px-12 lg:pt-20 lg:pb-28">
        <div className="relative max-w-prose">
          <Copy headline={headline} lede={lede} actions={actions} />
          <Flourish className="absolute -bottom-20 left-1/2 hidden lg:block" />
        </div>

        <Plate tone={plateTone} size="lg" rings animate className="justify-self-center">
          <Image
            src={art.src}
            alt={art.alt}
            width={520}
            height={640}
            preload
            sizes="(min-width: 1024px) 32rem, 80vw"
            className="relative h-[125%] w-auto max-w-none object-contain drop-shadow-[0_30px_40px_rgb(74_40_20/0.35)] motion-safe:animate-art-drop"
          />
        </Plate>

        {rail && (
          <nav aria-label="Categories" className="justify-self-center">
            <ul className="flex flex-wrap justify-center gap-4 lg:flex-col lg:gap-2 lg:[&>li:nth-child(even)]:translate-x-14">
              {rail}
            </ul>
          </nav>
        )}
      </div>
    </section>
  );
}
