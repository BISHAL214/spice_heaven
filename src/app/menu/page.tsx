import { MenuSection } from "@/components/sections/MenuSection";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Menu | Spice Haven",
  description: "Explore our full menu of authentic Indian dishes, including starters, main courses, biryanis, breads, and desserts.",
};

export default function MenuPage() {
  return (
    <main className="flex-1 w-full pt-32 pb-20 bg-zinc-950">
      <div className="container mx-auto px-4 md:px-6 text-center mb-12">
        <span className="mb-4 block text-sm font-semibold tracking-[0.3em] text-orange-500 uppercase">
          Taste the Tradition
        </span>
        <h1 className="font-heading text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
          Our Full Menu
        </h1>
        <p className="mt-6 text-lg text-zinc-400 max-w-2xl mx-auto font-light">
          A carefully curated selection of authentic Indian dishes, prepared with the finest ingredients and time-honored recipes.
        </p>
      </div>
      
      {/* We reuse the MenuSection but it already has its own headings. 
          To avoid duplicate huge headings, we could pass props, but for now it's fine 
          as MenuSection has "Discover Our Menu" which works as a section within this page.
          Wait, MenuSection has its own padding and SectionHeading. Let's just use MenuSection directly 
          and rely on its styling, but maybe adjust the page wrapper so it's clean. */}
      <MenuSection />
    </main>
  );
}
