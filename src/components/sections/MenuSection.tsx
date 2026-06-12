"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { fullMenu } from "@/lib/data";
import { SectionHeading } from "../ui/SectionHeading";
import { cn } from "@/lib/utils";

export function MenuSection() {
  const [activeCategory, setActiveCategory] = useState(fullMenu[0].category);

  return (
    <section id="menu" className="py-24 md:py-32 bg-zinc-950">
      <div className="container mx-auto px-4 md:px-6">
        <SectionHeading 
          title="Discover Our Menu" 
          subtitle="Culinary Delights"
        />

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2 md:gap-4 mb-16">
          {fullMenu.map((menu) => (
            <button
              key={menu.category}
              onClick={() => setActiveCategory(menu.category)}
              className={cn(
                "px-6 py-2 rounded-full text-sm font-medium transition-all",
                activeCategory === menu.category
                  ? "bg-orange-600 text-white shadow-lg"
                  : "bg-zinc-900 text-zinc-400 hover:text-white hover:bg-zinc-800"
              )}
            >
              {menu.category}
            </button>
          ))}
        </div>

        {/* Menu Items */}
        <div className="max-w-4xl mx-auto min-h-[400px]">
          <AnimatePresence mode="wait">
            {fullMenu.map((menu) => {
              if (menu.category !== activeCategory) return null;
              
              return (
                <motion.div
                  key={menu.category}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10"
                >
                  {menu.items.map((item, index) => (
                    <motion.div 
                      key={item.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="group"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-heading text-xl font-semibold text-zinc-50 group-hover:text-orange-500 transition-colors">
                          {item.name}
                        </h4>
                        <div className="flex-1 mx-4 border-b border-zinc-800 border-dashed" />
                        <span className="text-lg font-bold text-orange-500">
                          ₹{item.price}
                        </span>
                      </div>
                      <p className="text-sm text-zinc-400">
                        {item.description}
                      </p>
                    </motion.div>
                  ))}
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
        
      </div>
    </section>
  );
}
