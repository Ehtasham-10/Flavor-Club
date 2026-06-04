"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiX, FiChevronLeft, FiChevronRight, FiZoomIn } from "react-icons/fi";
import { galleryImages } from "@/data/gallery";
import type { GalleryImage } from "@/types";
import SectionTitle from "./SectionTitle";
import { staggerContainer, scaleIn } from "@/lib/animations";

const categories = [
  { id: "all", label: "All" },
  { id: "food", label: "Cuisine" },
  { id: "interior", label: "Ambiance" },
  { id: "chef", label: "Kitchen" },
  { id: "drinks", label: "Drinks" },
];

export default function GallerySection() {
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered = activeFilter === "all"
    ? galleryImages
    : galleryImages.filter((img) => img.category === activeFilter);

  const handlePrev = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex - 1 + filtered.length) % filtered.length);
  };

  const handleNext = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex + 1) % filtered.length);
  };

  return (
    <section
      id="gallery"
      className="py-24 md:py-32 bg-[#121212] relative overflow-hidden"
      aria-label="Gallery section"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Visual Journey"
          title="A Feast for"
          highlight="the Eyes"
          subtitle="Step inside Flavor Club through our curated collection of culinary artistry and atmospheric spaces."
        />

        {/* Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-10" role="tablist">
          {categories.map((cat) => (
            <button
              key={cat.id}
              role="tab"
              aria-selected={activeFilter === cat.id}
              onClick={() => setActiveFilter(cat.id)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
                activeFilter === cat.id
                  ? "bg-[#D4AF37] text-[#121212] font-bold"
                  : "bg-[#1a1a1a] text-[#F8F5F0]/60 border border-[#F8F5F0]/10 hover:border-[#D4AF37]/30 hover:text-[#D4AF37]"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Masonry Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="columns-2 md:columns-3 lg:columns-4 gap-3 space-y-3"
          >
            {filtered.map((image, index) => (
              <motion.div
                key={image.id}
                variants={scaleIn}
                initial="hidden"
                animate="visible"
                transition={{ delay: index * 0.05 }}
                onClick={() => setLightboxIndex(index)}
                className="group relative break-inside-avoid cursor-pointer rounded-2xl overflow-hidden border border-[#F8F5F0]/5 hover:border-[#D4AF37]/20 transition-all duration-300"
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  loading="lazy"
                  className="w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-[#121212]/0 group-hover:bg-[#121212]/50 transition-all duration-300 flex items-center justify-center">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.5 }}
                    whileHover={{ opacity: 1, scale: 1 }}
                    className="opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  >
                    <div className="w-12 h-12 rounded-full bg-[#D4AF37] flex items-center justify-center shadow-lg">
                      <FiZoomIn className="text-[#121212]" size={20} />
                    </div>
                  </motion.div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300 bg-gradient-to-t from-[#121212]/90 to-transparent">
                  <p className="text-[#F8F5F0] text-xs font-medium">{image.alt}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-[#000]/95 backdrop-blur-xl flex items-center justify-center p-4"
            role="dialog"
            aria-label="Image lightbox"
            aria-modal="true"
          >
            {/* Close */}
            <button
              onClick={() => setLightboxIndex(null)}
              aria-label="Close lightbox"
              className="absolute top-6 right-6 z-10 p-3 rounded-full bg-[#1a1a1a] text-[#F8F5F0] hover:text-[#D4AF37] hover:border-[#D4AF37]/30 border border-[#F8F5F0]/10 transition-all duration-200 focus:outline-none"
            >
              <FiX size={20} />
            </button>

            {/* Navigation */}
            <button
              onClick={handlePrev}
              aria-label="Previous image"
              className="absolute left-4 md:left-8 z-10 p-3 rounded-full bg-[#1a1a1a] text-[#F8F5F0] hover:text-[#D4AF37] border border-[#F8F5F0]/10 hover:border-[#D4AF37]/30 transition-all duration-200 focus:outline-none"
            >
              <FiChevronLeft size={24} />
            </button>
            <button
              onClick={handleNext}
              aria-label="Next image"
              className="absolute right-4 md:right-8 z-10 p-3 rounded-full bg-[#1a1a1a] text-[#F8F5F0] hover:text-[#D4AF37] border border-[#F8F5F0]/10 hover:border-[#D4AF37]/30 transition-all duration-200 focus:outline-none"
            >
              <FiChevronRight size={24} />
            </button>

            {/* Image */}
            <motion.div
              key={lightboxIndex}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="relative max-w-5xl max-h-[85vh] w-full"
            >
              <img
                src={filtered[lightboxIndex].src}
                alt={filtered[lightboxIndex].alt}
                className="w-full h-full object-contain rounded-2xl"
                style={{ maxHeight: "85vh" }}
              />
              <div className="absolute bottom-0 left-0 right-0 p-5 text-center">
                <p className="text-[#F8F5F0]/70 text-sm">{filtered[lightboxIndex].alt}</p>
                <p className="text-[#D4AF37]/60 text-xs mt-1">
                  {lightboxIndex + 1} / {filtered.length}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
