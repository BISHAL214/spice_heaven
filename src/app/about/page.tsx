import { About } from "@/components/sections/About";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";

export default function AboutPage() {
  return (
    <main className="flex-1 w-full pt-32 pb-20 bg-zinc-950 min-h-screen">
      <About />
      <WhyChooseUs />
    </main>
  );
}
