import fs from "node:fs";
import path from "node:path";
import { isBadgeLabel, type BadgeLabel } from "@/components/ui/badge";
import type { PlateTone } from "@/components/ui/plate";

export type MenuItem = {
  slug: string;
  name: string;
  category: string;
  description: string;
  priceMinor: number;
  badge?: BadgeLabel;
  image: string;
};

export type MenuCategory = { name: string; slug: string; tone: PlateTone; items: MenuItem[] };

/** Plate tone per category (style guide §2: tones follow the category, not chance). */
const CATEGORY_TONES: Record<string, PlateTone> = {
  "Espresso drinks": "mustard",
  Pastries: "berry",
  Sandwiches: "sage",
  "Cold drinks": "coral",
};

export function slugify(text: string): string {
  return text
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/** Minimal RFC 4180 line parser: commas inside double quotes, "" as an escaped quote. */
function parseLine(line: string): string[] {
  const out: string[] = [];
  let cell = "";
  let quoted = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (quoted) {
      if (ch === '"' && line[i + 1] === '"') {
        cell += '"';
        i++;
      } else if (ch === '"') quoted = false;
      else cell += ch;
    } else if (ch === '"') quoted = true;
    else if (ch === ",") {
      out.push(cell);
      cell = "";
    } else cell += ch;
  }
  out.push(cell);
  return out;
}

function parseMenu(csv: string): MenuItem[] {
  const [header, ...lines] = csv.replace(/^﻿/, "").trim().split(/\r?\n/);
  const cols = parseLine(header);
  const col = (name: string) => {
    const i = cols.indexOf(name);
    if (i === -1) throw new Error(`menu-items.csv is missing the "${name}" column`);
    return i;
  };
  const idx = { name: col("name"), category: col("category"), description: col("description"), price: col("price"), badge: col("badge") };

  return lines
    .filter((l) => l.trim() !== "")
    .map((line, n) => {
      const cells = parseLine(line);
      const price = Number(cells[idx.price]);
      if (!Number.isFinite(price)) throw new Error(`menu-items.csv row ${n + 2}: price "${cells[idx.price]}" is not a number`);
      const slug = slugify(cells[idx.name]);
      const badge = cells[idx.badge]?.trim();
      return {
        slug,
        name: cells[idx.name].trim(),
        category: cells[idx.category].trim(),
        description: cells[idx.description].trim(),
        priceMinor: Math.round(price * 100),
        badge: isBadgeLabel(badge) ? badge : undefined,
        image: `/images/menu/${slug}.jpg`,
      };
    });
}

// Read once at module scope: the file is the same for every request, so with
// cacheComponents it becomes part of the static shell (Next docs, caching §"Predictable values").
const MENU: MenuItem[] = parseMenu(fs.readFileSync(path.join(process.cwd(), "docs", "menu-items.csv"), "utf-8"));

export function getMenu(): MenuItem[] {
  return MENU;
}

export function getPopular(): MenuItem[] {
  return MENU.filter((item) => item.badge === "Popular");
}

/** Categories in the order they first appear in the CSV. */
export function getCategories(): MenuCategory[] {
  const map = new Map<string, MenuCategory>();
  for (const item of MENU) {
    let cat = map.get(item.category);
    if (!cat) {
      cat = { name: item.category, slug: slugify(item.category), tone: CATEGORY_TONES[item.category] ?? "honey", items: [] };
      map.set(item.category, cat);
    }
    cat.items.push(item);
  }
  return [...map.values()];
}

export function toneFor(category: string): PlateTone {
  return CATEGORY_TONES[category] ?? "honey";
}
