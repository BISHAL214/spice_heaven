"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

export function Hero() {
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith("/#")) {
      const isHomePage = window.location.pathname === "/";
      if (isHomePage) {
        e.preventDefault();
        const id = href.replace("/#", "#");
        const element = document.querySelector(id);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }
    }
  };

  return (
    <section id="home" className="relative min-h-screen w-full flex flex-col items-center pt-36 overflow-hidden bg-zinc-950">
      {/* Background glow effects */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-orange-600/20 blur-[120px]" />
        <div className="absolute bottom-[20%] right-[-10%] w-[40%] h-[40%] rounded-full bg-red-600/10 blur-[120px]" />
      </div>

      <div className="container relative z-10 mx-auto px-4 flex flex-col items-center text-center">
        
        {/* Typography */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl mx-auto w-full"
        >
          <h1 className="font-serif mb-6 text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-white leading-[1.1] md:whitespace-nowrap">
            Delicious Food,<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-500">Crafted With Passion</span>
          </h1>
          
          <p className="mb-10 text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto font-light leading-relaxed">
            Experience Fresh Ingredients, Bold Flavors, And Unforgettable Dining—All In One Place.
          </p>
          
          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Link
              href="/menu"
              className="px-8 py-4 bg-zinc-900/50 backdrop-blur-sm text-white font-semibold border-2 border-zinc-700 hover:border-white hover:bg-zinc-800 transition-all uppercase tracking-widest text-sm rounded-full"
            >
              View Menu
            </Link>
            <Link
              href="/#contact"
              onClick={(e) => handleNavClick(e, "/#contact")}
              className="px-8 py-4 bg-orange-600 text-white font-semibold border-2 border-orange-600 hover:bg-orange-500 transition-all uppercase tracking-widest text-sm rounded-full shadow-[0_0_20px_rgba(234,88,12,0.4)]"
            >
              Book A Table
            </Link>
          </div>
        </motion.div>
      </div>

      {/* 3D Floating Flat Lay Composition */}
      <div className="relative w-full flex-grow mt-20 flex justify-center items-end">
        
        {/* Main Center Dish (Pizza) - Peaking from bottom */}
        <motion.div
          initial={{ y: 200, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
          className="absolute -bottom-[20%] md:-bottom-[40%] left-1/2 -translate-x-1/2 w-[500px] h-[500px] md:w-[800px] md:h-[800px] z-20"
        >
          <div className="relative w-full h-full rounded-full overflow-hidden shadow-[0_-20px_50px_rgba(0,0,0,0.8)] border-[8px] border-zinc-950">
            <Image
              src="https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1200&q=80"
              alt="Delicious Pizza"
              fill
              className="object-cover object-center scale-100"
              priority
            />
          </div>
        </motion.div>

        {/* Floating Ingredient 1 */}
        <motion.div
          animate={{ y: [0, -15, 0], rotate: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
          className="absolute top-0 left-[10%] md:left-[20%] w-16 h-16 md:w-24 md:h-24 rounded-full overflow-hidden shadow-2xl z-10 border-2 border-zinc-800"
        >
          <Image src="https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=300&q=80" alt="Tomato" fill className="object-cover" />
        </motion.div>

        {/* Floating Ingredient 2 */}
        <motion.div
          animate={{ y: [0, 20, 0], rotate: [0, -15, 0] }}
          transition={{ repeat: Infinity, duration: 8, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-[40%] left-[5%] md:left-[15%] w-12 h-12 md:w-20 md:h-20 rounded-full overflow-hidden shadow-2xl z-30 border-2 border-zinc-800"
        >
          <Image src="https://images.unsplash.com/photo-1600857062241-98e5dba7f214?auto=format&fit=crop&w=300&q=80" alt="Basil" fill className="object-cover" />
        </motion.div>

        {/* Floating Ingredient 3 */}
        <motion.div
          animate={{ y: [0, -20, 0], rotate: [0, 20, 0] }}
          transition={{ repeat: Infinity, duration: 7, ease: "easeInOut", delay: 0.5 }}
          className="absolute top-10 right-[15%] md:right-[25%] w-14 h-14 md:w-20 md:h-20 rounded-full overflow-hidden shadow-2xl z-10 border-2 border-zinc-800"
        >
          <Image src="https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=300&q=80" alt="Tomato" fill className="object-cover" />
        </motion.div>

        {/* Floating Ingredient 4 */}
        <motion.div
          animate={{ y: [0, 15, 0], rotate: [0, -10, 0] }}
          transition={{ repeat: Infinity, duration: 6.5, ease: "easeInOut", delay: 1.5 }}
          className="absolute bottom-[50%] right-[5%] md:right-[15%] w-16 h-16 md:w-24 md:h-24 rounded-full overflow-hidden shadow-2xl z-30 border-2 border-zinc-800"
        >
          <Image src="https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=300&q=80" alt="Spice Bowl" fill className="object-cover" />
        </motion.div>
        
      </div>
    </section>
  );
}
