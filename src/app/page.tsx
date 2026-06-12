import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { FeaturedDishes } from "@/components/sections/FeaturedDishes";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { Gallery } from "@/components/sections/Gallery";
import { Testimonials } from "@/components/sections/Testimonials";
import { Contact } from "@/components/sections/Contact";

export default function Home() {
  return (
    <main className="flex-1 w-full">
      <Hero />
      <About />
      <FeaturedDishes />
      <WhyChooseUs />
      <Gallery />
      <Testimonials />
      <Contact />
    </main>
  );
}
