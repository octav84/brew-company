import type { Metadata } from "next";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ReserveButton } from "@/components/ui/reserve";

export const metadata: Metadata = {
  title: "About us",
  description: "How Nell and Tomasz turned an empty railway arch in Bermondsey into Brew & Co.",
};

export default function AboutPage() {
  return (
    <main className="bg-surface">
      <div className="bg-surface-hero">
        <div className="mx-auto grid max-w-page items-center gap-10 px-6 py-12 lg:grid-cols-[1fr_1fr] lg:gap-16 lg:px-12 lg:py-20">
          <div className="max-w-prose">
            <h1 className="text-headline font-bold text-ink text-balance lg:text-display">
              Two early risers and a railway arch
            </h1>
            <p className="mt-6 text-lede text-ink-muted text-pretty">
              Brew &amp; Co. started with a borrowed espresso machine, a second-hand oven and a lot of alarms set for 05:00.
            </p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-frame">
            <Image
              src="/images/about/founders.jpg"
              alt="A baker holding a tray of freshly baked croissants"
              fill
              preload
              sizes="(min-width: 1024px) 36rem, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>

      <article className="mx-auto max-w-page px-6 py-16 lg:px-12 lg:py-20">
        <div className="max-w-prose text-body text-ink">
          <h2 className="text-heading font-bold text-ink">How it started</h2>
          <p className="mt-4 text-pretty">
            Nell Hargreaves grew up above her grandmother&apos;s bakery in Hebden Bridge, where her first job was
            sweeping up flour before school. Tomasz Nowak trained as a barista in Kraków and came to London in 2014 with
            one suitcase and a hand grinder he still refuses to replace.
          </p>
          <p className="mt-4 text-pretty">
            They met on the Saturday morning shift at Maltby Street Market, on neighbouring stalls. Nell&apos;s cardamom
            buns kept selling out by ten, and Tomasz kept giving his coffee away to the people queuing for them. By the
            end of that summer they were sharing a stall, and a notebook full of plans.
          </p>
        </div>

        <div className="relative mt-12 aspect-[16/9] max-w-4xl overflow-hidden rounded-frame">
          <Image
            src="/images/about/interior.jpg"
            alt="Inside the café: an exposed brick wall, a wooden table and metal chairs"
            fill
            sizes="(min-width: 1024px) 56rem, 100vw"
            className="object-cover"
          />
        </div>

        <div className="mt-12 max-w-prose text-body text-ink">
          <h2 className="text-heading font-bold text-ink">The arch</h2>
          <p className="mt-4 text-pretty">
            In 2019 they took on Arch 7, a damp, empty railway arch a few minutes from the market. They spent six months
            stripping it back to the brick themselves, with friends paid in coffee and buns. The trains still rumble
            overhead every few minutes. Regulars say you stop noticing; Nell says you never quite do.
          </p>

          <h2 className="mt-12 text-heading font-bold text-ink">What we care about</h2>
          <p className="mt-4 text-pretty">
            Tomasz roasts our house blend every Monday in small batches, from beans bought directly from two farms in
            Colombia and Ethiopia. Nell and her team start baking at 05:00, so everything on the counter was made that
            morning. Lunch is simple and made to order: good bread, good fillings, no shortcuts.
          </p>
          <p className="mt-4 text-pretty">
            We also wanted somewhere people actually spend time. That&apos;s why Friday evenings belong to Open Mic
            Night, and why Tomasz opens up his roasting notes every Tuesday morning for a coffee tasting. Come and say
            hello. There&apos;s usually a bun with your name on it.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <ReserveButton size="lg" />
            <Button href="/menu" variant="secondary" size="lg">
              See the menu
            </Button>
          </div>
        </div>
      </article>
    </main>
  );
}
