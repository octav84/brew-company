import type { Metadata } from "next";
import { MenuCategoryBar } from "@/components/ui/menu-category-bar";
import { MenuSection } from "@/components/ui/menu-section";
import { getCategories } from "@/lib/menu";

export const metadata: Metadata = {
  title: "Menu",
  description: "Espresso drinks, pastries baked every morning, sandwiches and cold drinks at Brew & Co. in Bermondsey.",
};

export default function MenuPage() {
  const categories = getCategories();

  return (
    <main className="bg-surface">
      <div className="bg-surface-hero">
        <div className="mx-auto max-w-page px-6 pt-12 pb-10 lg:px-12 lg:pt-16">
          <h1 className="text-headline font-bold text-ink lg:text-display">Menu</h1>
          <p className="mt-4 max-w-prose text-lede text-ink-muted text-pretty">
            Our house blend is roasted every Monday. Pastries come out of the oven from opening time, and sandwiches are made to
            order until 15:00. Oat, almond and soy milk at no extra cost.
          </p>
        </div>
      </div>

      {/* Category bar: sticks to the top and highlights the category in view. */}
      <MenuCategoryBar categories={categories.map(({ slug, name }) => ({ slug, name }))} />

      <div className="mx-auto max-w-page divide-y divide-line px-6 lg:px-12">
        {categories.map((cat) => (
          <MenuSection
            key={cat.slug}
            slug={cat.slug}
            title={cat.name}
            tone={cat.tone}
            className="py-14 lg:py-16"
            items={cat.items.map((item) => ({ ...item, imageAlt: "" }))}
          />
        ))}
      </div>
    </main>
  );
}
