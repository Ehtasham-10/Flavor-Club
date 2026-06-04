"use client";

import { motion } from "framer-motion";
import { FiArrowDown } from "react-icons/fi";
import { HiStar } from "react-icons/hi";

const trustStats = [
  { value: "4.9", label: "Star Rating", icon: "⭐" },
  { value: "12+", label: "Years of Excellence", icon: "🏆" },
  { value: "50K+", label: "Happy Guests", icon: "❤️" },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15, delayChildren: 0.3 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" as const } },
};

export default function Hero() {
  const handleScroll = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      aria-label="Hero section"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.pexels.com/photos/34723813/pexels-photo-34723813.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1080&w=1920"
          alt="Elegant Flavor Club dining room"
          className="w-full h-full object-cover scale-110"
          style={{
            animation: "kenBurns 20s ease-in-out infinite alternate",
          }}
        />
        {/* Multi-layer overlay for depth */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#121212]/70 via-[#121212]/50 to-[#121212]/90" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#121212]/60 via-transparent to-[#121212]/40" />
        {/* Gold shimmer overlay */}
        <div className="absolute inset-0 bg-gradient-to-tr from-[#D4AF37]/5 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-32">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center"
        >
          {/* Pre-headline badge */}
          <motion.div variants={itemVariants}>
            <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 backdrop-blur-sm mb-8">
              <span className="text-[#D4AF37] text-xs tracking-[0.3em] uppercase font-semibold">
                ✦ Award-Winning Fine Dining ✦
              </span>
            </div>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            variants={itemVariants}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-[#F8F5F0] leading-[1.05] tracking-tight mb-6"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            An Extraordinary
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] via-[#F0D060] to-[#B8962E]">
              Dining Experience
            </span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            variants={itemVariants}
            className="max-w-2xl text-[#F8F5F0]/70 text-lg sm:text-xl leading-relaxed mb-12 font-light"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            Where culinary artistry meets timeless elegance. Every dish tells a story,
            every visit becomes a memory, and every moment is crafted for you.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center gap-4 mb-16"
          >
            <button
              onClick={() => handleScroll("#menu")}
              className="group relative px-8 py-4 bg-gradient-to-r from-[#D4AF37] to-[#B8962E] text-[#121212] text-sm font-bold rounded-full tracking-widest uppercase hover:shadow-2xl hover:shadow-[#D4AF37]/30 hover:-translate-y-1 transition-all duration-300 overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
              aria-label="View our menu"
            >
              <span className="relative z-10">View Menu</span>
              <div className="absolute inset-0 bg-gradient-to-r from-[#F0D060] to-[#D4AF37] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </button>

            <button
              onClick={() => handleScroll("#reservations")}
              className="px-8 py-4 border-2 border-[#F8F5F0]/40 text-[#F8F5F0] text-sm font-semibold rounded-full tracking-widest uppercase hover:border-[#D4AF37] hover:text-[#D4AF37] hover:bg-[#D4AF37]/5 hover:-translate-y-1 transition-all duration-300 backdrop-blur-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
              aria-label="Reserve a table"
            >
              Reserve Table
            </button>

            <button
              onClick={() => handleScroll("#menu")}
              className="px-8 py-4 border-2 border-[#D4AF37]/30 text-[#D4AF37] text-sm font-semibold rounded-full tracking-widest uppercase hover:border-[#D4AF37] hover:bg-[#D4AF37]/10 hover:-translate-y-1 transition-all duration-300 backdrop-blur-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
              aria-label="Order online"
            >
              Order Online
            </button>
          </motion.div>

          {/* Trust Stats */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center gap-6 sm:gap-12"
          >
            {trustStats.map((stat, i) => (
              <div key={i} className="flex flex-col items-center">
                <div className="flex items-center gap-2 mb-1">
                  {stat.value === "4.9" && (
                    <div className="flex gap-0.5">
                      {[...Array(5)].map((_, j) => (
                        <HiStar key={j} className="text-[#D4AF37]" size={14} />
                      ))}
                    </div>
                  )}
                  <span
                    className="text-3xl font-bold text-[#D4AF37]"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {stat.value}
                  </span>
                </div>
                <span className="text-[#F8F5F0]/50 text-xs tracking-widest uppercase">
                  {stat.label}
                </span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2, duration: 0.8 }}
        onClick={() => handleScroll("#menu")}
        aria-label="Scroll down to menu"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-[#F8F5F0]/40 hover:text-[#D4AF37] transition-colors duration-200 group focus:outline-none"
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <FiArrowDown size={20} />
        </motion.div>
      </motion.button>

      <style jsx>{`
        @keyframes kenBurns {
          from { transform: scale(1.1) translate(0, 0); }
          to { transform: scale(1.2) translate(-2%, -1%); }
        }
      `}</style>
    </section>
  );
}
