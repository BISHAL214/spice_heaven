"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { testimonials } from "@/lib/data";
import { SectionHeading } from "../ui/SectionHeading";

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 md:py-32 bg-zinc-900 border-t border-zinc-800">
      <div className="container mx-auto px-4 md:px-6">
        <SectionHeading 
          title="What Our Diners Say" 
          subtitle="Testimonials"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative p-8 rounded-2xl bg-zinc-950 border border-zinc-800"
            >
              <div className="absolute -top-5 right-8 text-orange-500/20">
                <Quote size={60} />
              </div>
              
              <div className="flex gap-1 mb-6 text-orange-500">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    size={18} 
                    fill={i < testimonial.rating ? "currentColor" : "none"} 
                    className={i < testimonial.rating ? "text-orange-500" : "text-zinc-700"}
                  />
                ))}
              </div>
              
              <p className="text-zinc-300 italic mb-8 relative z-10 line-clamp-4">
                &quot;{testimonial.text}&quot;
              </p>
              
              <div className="flex items-center gap-4 border-t border-zinc-800 pt-6">
                <div className="h-10 w-10 rounded-full bg-orange-600 flex items-center justify-center text-white font-bold text-lg">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-heading font-semibold text-zinc-50">{testimonial.name}</h4>
                  <p className="text-xs text-zinc-500">Verified Diner</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
