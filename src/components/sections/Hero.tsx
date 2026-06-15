"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

export function Hero() {
  return (
    <section id="home" className="relative min-h-[80vh] w-full flex items-center pt-24 pb-12 overflow-hidden bg-zinc-950">
      <div className="container relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center">
        
        {/* Left Column - Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-full md:w-1/2 flex flex-col justify-center text-center md:text-left z-20"
        >
          <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-yellow-400 leading-[1.1]">
            Spice Haven
          </h1>
          
          <h2 className="font-serif text-2xl md:text-3xl text-white mt-2">
            Authentic Indian
          </h2>

          <p className="mt-6 text-lg text-zinc-400 max-w-md mx-auto md:mx-0 font-light leading-relaxed">
            We are a family owned Indian restaurant, focused on traditional recipes served with a modern twist. Experience the finest ingredients and bold flavors.
          </p>
          
          <Link
            href="/contact"
            className="mt-8 px-8 py-4 bg-orange-600 text-white font-bold rounded-xl w-fit mx-auto md:mx-0 hover:bg-orange-500 transition-colors shadow-lg shadow-orange-600/20"
          >
            Reserve a Table
          </Link>
        </motion.div>

        {/* Right Column - Image */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          className="w-full md:w-1/2 flex justify-center md:justify-end mt-12 md:mt-0 relative z-10"
        >
          <div className="relative w-[300px] h-[350px] sm:w-[400px] sm:h-[450px] md:translate-y-12 rounded-3xl overflow-hidden shadow-2xl shadow-black/50">
            <Image
              src="/window.svg"
              alt="Restaurant Image"
              fill
              className="object-cover bg-zinc-800"
              priority
            />
          </div>
        </motion.div>
        
      </div>
    </section>
  );
}
