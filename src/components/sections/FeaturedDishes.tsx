"use client";

import { motion } from "framer-motion";
import { featuredDishes } from "@/lib/data";
import { DishCard } from "../ui/DishCard";
import { SectionHeading } from "../ui/SectionHeading";

export function FeaturedDishes() {
  return (
    <section className="py-24 md:py-32 bg-zinc-900 border-t border-zinc-800">
      <div className="container mx-auto px-4 md:px-6">
        <SectionHeading 
          title="Our Signature Creations" 
          subtitle="Featured Dishes"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredDishes.map((dish, index) => (
            <motion.div
              key={dish.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <DishCard {...dish} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
