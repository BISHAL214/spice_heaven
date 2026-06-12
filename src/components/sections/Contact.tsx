"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Mail } from "lucide-react";
import { SectionHeading } from "../ui/SectionHeading";
import { useState } from "react";

export function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 3000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 md:py-32 bg-zinc-950">
      <div className="container mx-auto px-4 md:px-6">
        <SectionHeading 
          title="Get In Touch" 
          subtitle="Contact Us"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 mt-12">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
          >
            <div className="bg-zinc-900 rounded-3xl p-8 md:p-12 border border-zinc-800">
              <h3 className="font-heading text-2xl font-bold text-zinc-50 mb-8">Make a Reservation</h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-medium text-zinc-400">Full Name</label>
                    <input 
                      type="text" 
                      id="name" 
                      required
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-3 text-zinc-50 focus:outline-none focus:border-orange-500 transition-colors"
                      placeholder="John Doe"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="phone" className="text-sm font-medium text-zinc-400">Phone Number</label>
                    <input 
                      type="tel" 
                      id="phone" 
                      required
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-3 text-zinc-50 focus:outline-none focus:border-orange-500 transition-colors"
                      placeholder="+91 98765 43210"
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="date" className="text-sm font-medium text-zinc-400">Date</label>
                    <input 
                      type="date" 
                      id="date" 
                      required
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-3 text-zinc-50 focus:outline-none focus:border-orange-500 transition-colors [color-scheme:dark]"
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="guests" className="text-sm font-medium text-zinc-400">Guests</label>
                    <select 
                      id="guests" 
                      className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-3 text-zinc-50 focus:outline-none focus:border-orange-500 transition-colors appearance-none"
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8, "9+"].map(num => (
                        <option key={num} value={num}>{num} Person{num !== 1 ? 's' : ''}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-medium text-zinc-400">Special Requests (Optional)</label>
                  <textarea 
                    id="message" 
                    rows={4}
                    className="w-full bg-zinc-950 border border-zinc-800 rounded-lg px-4 py-3 text-zinc-50 focus:outline-none focus:border-orange-500 transition-colors resize-none"
                    placeholder="Any dietary requirements or special occasions?"
                  />
                </div>

                <button 
                  type="submit" 
                  disabled={isSubmitting || submitted}
                  className="w-full rounded-lg bg-orange-600 px-8 py-4 text-center font-semibold text-white transition-all hover:bg-orange-500 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? "Processing..." : submitted ? "Request Sent!" : "Book Table"}
                </button>
              </form>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5 }}
            className="flex flex-col justify-between"
          >
            <div className="space-y-8 mb-12">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-zinc-900 flex items-center justify-center text-orange-500 border border-zinc-800">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-zinc-50 mb-1">Visit Us</h4>
                  <p className="text-zinc-400 leading-relaxed">
                    12 Park Street, Salt Lake Sector V,<br />
                    Kolkata, West Bengal 700091
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-zinc-900 flex items-center justify-center text-orange-500 border border-zinc-800">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-zinc-50 mb-1">Call Us</h4>
                  <p className="text-zinc-400 leading-relaxed">
                    +91 98765 43210<br />
                    +91 98765 43211
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-zinc-900 flex items-center justify-center text-orange-500 border border-zinc-800">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-zinc-50 mb-1">Email Us</h4>
                  <p className="text-zinc-400 leading-relaxed">
                    hello@spicehaven.in<br />
                    reservations@spicehaven.in
                  </p>
                </div>
              </div>
            </div>

            <div className="h-[300px] w-full rounded-3xl overflow-hidden border border-zinc-800 relative grayscale hover:grayscale-0 transition-all duration-500">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14736.275323812267!2d88.4237194!3d22.576504!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a0275b020703c0d%3A0xece6f8e0fc2e1613!2sSector%20V%2C%20Bidhannagar%2C%20Kolkata%2C%20West%20Bengal!5e0!3m2!1sen!2sin!4v1705608248102!5m2!1sen!2sin" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={false} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Spice Haven Location"
              />
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
