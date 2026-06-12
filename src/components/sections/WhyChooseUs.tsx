"use client";

import { motion } from "framer-motion";
import { Leaf, ChefHat, Clock, Sparkles } from "lucide-react";
import { features } from "@/lib/data";
import { SectionHeading } from "../ui/SectionHeading";

const iconMap: Record<string, React.ReactNode> = {
  leaf: <Leaf size={32} />,
  "chef-hat": <ChefHat size={32} />,
  clock: <Clock size={32} />,
  sparkles: <Sparkles size={32} />,
};

export function WhyChooseUs() {
  return (
    <section className="py-24 md:py-32 bg-zinc-900 border-t border-zinc-800 relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute top-0 right-0 -mr-32 -mt-32 w-96 h-96 bg-orange-600/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 -ml-32 -mb-32 w-96 h-96 bg-orange-600/5 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <SectionHeading 
          title="Why Dine With Us" 
          subtitle="Our Promise"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-8 rounded-2xl bg-zinc-950 border border-zinc-800 hover:border-orange-500/50 transition-colors group"
            >
              <div className="mb-6 inline-flex h-16 w-16 items-center justify-center rounded-xl bg-orange-500/10 text-orange-500 group-hover:bg-orange-500 group-hover:text-white transition-colors duration-300">
                {iconMap[feature.icon]}
              </div>
              <h3 className="font-heading text-xl font-semibold text-zinc-50 mb-3">
                {feature.title}
              </h3>
              <p className="text-zinc-400 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
