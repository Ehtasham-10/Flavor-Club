"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { menuItems, menuCategories } from "@/data/menu";
import type { MenuCategory } from "@/types";
import MenuCard from "./MenuCard";
import SectionTitle from "./SectionTitle";

const categoryIcons: Record<string, string> = {
  coffee: "☕",
  burgers: "🍔",
  pizza: "🍕",
  desserts: "🍮",
  drinks: "🍸",
  "chefs-specials": "👨‍🍳",
};

export default function MenuSection() {
  const [activeCategory, setActiveCategory] = useState<MenuCategory | "all">("all");

  const filtered =
    activeCategory === "all"
      ? menuItems
      : menuItems.filter((item) => item.category === activeCategory);

  return (
    <section
      id="menu"
      className="py-24 md:py-32 bg-[#121212] relative overflow-hidden"
      aria-label="Menu section"
    >
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-96 h-96 rounded-full bg-[#D4AF37]/3 blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-[#D4AF37]/3 blur-3xl translate-x-1/2 translate-y-1/2 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Our Culinary Journey"
          title="Crafted with"
          highlight="Passion & Precision"
          subtitle="Every dish is a love letter to gastronomy — made from the finest ingredients, prepared by masters of the culinary arts."
        />

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-12" role="tablist" aria-label="Menu categories">
          <button
            role="tab"
            aria-selected={activeCategory === "all"}
            onClick={() => setActiveCategory("all")}
            className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
              activeCategory === "all"
                ? "bg-gradient-to-r from-[#D4AF37] to-[#B8962E] text-[#121212] shadow-lg shadow-[#D4AF37]/20"
                : "bg-[#1a1a1a] text-[#F8F5F0]/60 border border-[#F8F5F0]/10 hover:border-[#D4AF37]/30 hover:text-[#D4AF37]"
            }`}
          >
            All Items
          </button>
          {menuCategories.map((cat) => (
            <button
              key={cat.id}
              role="tab"
              aria-selected={activeCategory === cat.id}
              onClick={() => setActiveCategory(cat.id as MenuCategory)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
                activeCategory === cat.id
                  ? "bg-gradient-to-r from-[#D4AF37] to-[#B8962E] text-[#121212] shadow-lg shadow-[#D4AF37]/20"
                  : "bg-[#1a1a1a] text-[#F8F5F0]/60 border border-[#F8F5F0]/10 hover:border-[#D4AF37]/30 hover:text-[#D4AF37]"
              }`}
            >
              <span>{categoryIcons[cat.id]}</span>
              {cat.label}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            {filtered.map((item) => (
              <MenuCard key={item.id} item={item} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
