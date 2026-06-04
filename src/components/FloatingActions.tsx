"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { FiPhone, FiCalendar } from "react-icons/fi";

export default function FloatingActions() {
  const [showWhatsApp, setShowWhatsApp] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowWhatsApp(true), 3000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 200);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleReserve = () => {
    document.querySelector("#reservations")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      {/* Floating WhatsApp Button (Desktop) */}
      <AnimatePresence>
        {showWhatsApp && (
          <motion.div
            initial={{ opacity: 0, scale: 0, x: 20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0 }}
            transition={{ type: "spring", damping: 15 }}
            className="fixed bottom-8 right-6 z-50 hidden sm:flex flex-col items-end gap-3"
          >
            {/* Tooltip */}
            <motion.div
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-[#1a1a1a] border border-green-500/20 text-[#F8F5F0] text-xs px-3 py-2 rounded-xl shadow-lg whitespace-nowrap"
            >
              <span className="text-green-400 font-semibold">💬 Chat with us</span>
              <br />
              <span className="text-[#F8F5F0]/50">We reply instantly!</span>
            </motion.div>

            <a
              href="https://wa.me/15551234567?text=Hello%20Flavor%20Club!%20I'd%20like%20to%20make%20a%20reservation."
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with us on WhatsApp"
              className="group relative w-14 h-14 rounded-full bg-green-500 flex items-center justify-center shadow-2xl shadow-green-500/30 hover:bg-green-400 hover:scale-110 transition-all duration-300 focus:outline-none focus-visible:ring-4 focus-visible:ring-green-400"
            >
              <FaWhatsapp size={28} className="text-white" />
              {/* Ping animation */}
              <span className="absolute inset-0 rounded-full bg-green-400 animate-ping opacity-25" />
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Sticky Bottom Bar */}
      <AnimatePresence>
        {scrolled && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ type: "spring", damping: 20 }}
            className="fixed bottom-0 left-0 right-0 z-50 sm:hidden bg-[#0a0a0a]/95 backdrop-blur-xl border-t border-[#D4AF37]/10 px-4 py-3 safe-area-inset-bottom"
            role="complementary"
            aria-label="Quick actions"
          >
            <div className="flex gap-2 max-w-sm mx-auto">
              {/* Reserve */}
              <button
                onClick={handleReserve}
                className="flex-1 flex flex-col items-center gap-1 py-2.5 bg-gradient-to-r from-[#D4AF37] to-[#B8962E] text-[#121212] rounded-2xl font-bold text-xs focus:outline-none"
              >
                <FiCalendar size={18} />
                Reserve
              </button>

              {/* Call */}
              <a
                href="tel:+15551234567"
                aria-label="Call us"
                className="flex-1 flex flex-col items-center gap-1 py-2.5 bg-[#1a1a1a] border border-[#F8F5F0]/10 text-[#F8F5F0] rounded-2xl text-xs font-medium focus:outline-none"
              >
                <FiPhone size={18} />
                Call Now
              </a>

              {/* WhatsApp */}
              <a
                href="https://wa.me/15551234567?text=Hello%20Flavor%20Club!"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
                className="flex-1 flex flex-col items-center gap-1 py-2.5 bg-green-500/10 border border-green-500/20 text-green-400 rounded-2xl text-xs font-medium focus:outline-none"
              >
                <FaWhatsapp size={18} />
                WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
