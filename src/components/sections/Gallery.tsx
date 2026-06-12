"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { galleryImages } from "@/lib/data";
import { SectionHeading } from "../ui/SectionHeading";

export function Gallery() {
  return (
    <section id="gallery" className="py-24 md:py-32 bg-zinc-950">
      <div className="container mx-auto px-4 md:px-6">
        <SectionHeading 
          title="A Glimpse of Haven" 
          subtitle="Our Gallery"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryImages.map((src, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative aspect-square w-full overflow-hidden rounded-2xl group cursor-pointer"
            >
              <Image
                src={src}
                alt={`Gallery image ${index + 1}`}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-zinc-950/0 transition-colors duration-300 group-hover:bg-zinc-950/40" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
