"use client";

import Image from "next/image";
import { motion } from "framer-motion";

interface DishCardProps {
  name: string;
  price: number;
  description: string;
  image?: string;
  tag?: string;
}

export function DishCard({ name, price, description, image, tag }: DishCardProps) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="group relative overflow-hidden rounded-2xl bg-zinc-900 border border-zinc-800 transition-colors hover:border-orange-500/50"
    >
      {image && (
        <div className="aspect-video w-full overflow-hidden">
          <Image
            src={image}
            alt={name}
            width={600}
            height={400}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
        </div>
      )}
      
      {tag && (
        <div className="absolute top-4 right-4 rounded-full bg-orange-600 px-3 py-1 text-xs font-semibold tracking-wider text-white">
          {tag}
        </div>
      )}

      <div className="p-6">
        <div className="mb-2 flex items-start justify-between gap-4">
          <h3 className="font-heading text-xl font-semibold text-zinc-50">{name}</h3>
          <span className="shrink-0 text-lg font-bold text-orange-500">
            ₹{price}
          </span>
        </div>
        <p className="text-sm leading-relaxed text-zinc-400 line-clamp-2">
          {description}
        </p>
      </div>
    </motion.div>
  );
}
