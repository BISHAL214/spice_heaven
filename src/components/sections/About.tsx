"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { SectionHeading } from "../ui/SectionHeading";

export function About() {
  return (
    <section id="about" className="py-24 md:py-32 bg-zinc-950">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl">
              <Image
                src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1000&q=80"
                alt="Chef preparing food"
                fill
                className="object-cover"
              />
            </div>
            {/* Decorative Elements */}
            <div className="absolute -bottom-8 -right-8 h-48 w-48 rounded-full border border-orange-500/30 border-dashed animate-[spin_20s_linear_infinite]" />
            <div className="absolute -top-8 -left-8 h-32 w-32 rounded-full border border-orange-500/30 border-dashed animate-[spin_15s_linear_infinite_reverse]" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <SectionHeading 
              title="A Fusion of Taste and Comfort" 
              subtitle="Our Story"
              centered={false}
            />
            
            <div className="space-y-6 text-zinc-400 text-lg leading-relaxed">
              <p>
                Spice Haven is a modern Indian restaurant offering traditional recipes with a contemporary dining experience. We believe that food is not just about sustenance, but about celebration, culture, and connection.
              </p>
              <p>
                From aromatic biryanis and sizzling tandoori platters to rich curries and handcrafted desserts, every dish is prepared using fresh ingredients and authentic spices sourced directly from the heart of India.
              </p>
              <p>
                Whether you&apos;re looking for a quick lunch, a family dinner, or a romantic evening, our warm ambiance and dedicated staff ensure an unforgettable culinary journey.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-8">
              <div>
                <h4 className="font-heading text-4xl font-bold text-orange-500 mb-2">15+</h4>
                <p className="text-zinc-400">Years of Experience</p>
              </div>
              <div>
                <h4 className="font-heading text-4xl font-bold text-orange-500 mb-2">50+</h4>
                <p className="text-zinc-400">Authentic Dishes</p>
              </div>
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
