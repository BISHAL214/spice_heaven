import { Hero } from "@/components/sections/Hero";
import { Testimonials } from "@/components/sections/Testimonials";

export default function Home() {
  return (
    <main className="flex-1 w-full">
      <Hero />
      <Testimonials />
    </main>
  );
}
