"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiStar, HiCheckBadge } from "react-icons/hi2";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { testimonials } from "@/data/testimonials";
import SectionTitle from "./SectionTitle";

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const next = useCallback(() => {
    setDirection(1);
    setCurrent((c) => (c + 1) % testimonials.length);
  }, []);

  const prev = useCallback(() => {
    setDirection(-1);
    setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);
  }, []);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const id = setInterval(next, 5000);
    return () => clearInterval(id);
  }, [isAutoPlaying, next]);

  const variants = {
    enter: (dir: number) => ({ opacity: 0, x: dir > 0 ? 100 : -100 }),
    center: { opacity: 1, x: 0 },
    exit: (dir: number) => ({ opacity: 0, x: dir > 0 ? -100 : 100 }),
  };

  const t = testimonials[current];

  return (
    <section
      id="reviews"
      className="py-24 md:py-32 bg-[#0d0d0d] relative overflow-hidden"
      aria-label="Customer reviews"
    >
      {/* Decorative gold circle */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-[#D4AF37]/5 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full border border-[#D4AF37]/5 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Google Reviews Summary */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-16 p-6 bg-[#1a1a1a] rounded-2xl border border-[#D4AF37]/10 max-w-xl mx-auto"
        >
          <div className="flex flex-col items-center sm:items-start gap-1">
            <p className="text-5xl font-bold text-[#D4AF37]"
              style={{ fontFamily: "'Playfair Display', serif" }}>4.9</p>
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <HiStar key={i} className="text-[#D4AF37]" size={18} />
              ))}
            </div>
            <p className="text-[#F8F5F0]/40 text-sm">Based on 2,400+ reviews</p>
          </div>
          <div className="w-px h-16 bg-[#D4AF37]/10 hidden sm:block" />
          <div className="flex flex-col gap-2">
            {[5, 4, 3].map((stars, i) => (
              <div key={stars} className="flex items-center gap-3">
                <span className="text-[#F8F5F0]/40 text-xs w-4">{stars}</span>
                <HiStar className="text-[#D4AF37]" size={12} />
                <div className="w-28 h-1.5 bg-[#252525] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#D4AF37] to-[#B8962E] rounded-full"
                    style={{ width: i === 0 ? "85%" : i === 1 ? "10%" : "5%" }}
                  />
                </div>
                <span className="text-[#F8F5F0]/30 text-xs">
                  {i === 0 ? "85%" : i === 1 ? "10%" : "5%"}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        <SectionTitle
          eyebrow="Guest Experiences"
          title="What Our Guests"
          highlight="Are Saying"
          subtitle="Over 50,000 guests have dined at Flavor Club. Here are a few of their stories."
        />

        {/* Carousel */}
        <div className="max-w-4xl mx-auto">
          <div className="relative">
            <AnimatePresence custom={direction} mode="wait">
              <motion.div
                key={current}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="bg-[#1a1a1a] rounded-3xl p-8 md:p-12 border border-[#F8F5F0]/5 relative"
              >
                {/* Quote mark */}
                <div className="absolute top-6 right-8 text-8xl text-[#D4AF37]/10 font-serif leading-none select-none">
                  "
                </div>

                {/* Stars */}
                <div className="flex gap-1 mb-6">
                  {[...Array(t.rating)].map((_, i) => (
                    <HiStar key={i} className="text-[#D4AF37]" size={20} />
                  ))}
                </div>

                {/* Review */}
                <blockquote className="text-[#F8F5F0]/80 text-lg md:text-xl leading-relaxed mb-8 italic font-light">
                  "{t.review}"
                </blockquote>

                {/* Reviewer */}
                <div className="flex items-center gap-4">
                  <div className="relative flex-shrink-0">
                    <img
                      src={t.avatar}
                      alt={t.name}
                      className="w-14 h-14 rounded-full object-cover border-2 border-[#D4AF37]/30"
                    />
                    {t.verified && (
                      <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-[#D4AF37] rounded-full flex items-center justify-center">
                        <HiCheckBadge size={12} className="text-[#121212]" />
                      </div>
                    )}
                  </div>
                  <div>
                    <p className="text-[#F8F5F0] font-bold">{t.name}</p>
                    <div className="flex items-center gap-2 mt-0.5">
                      {t.verified && (
                        <span className="text-[#D4AF37] text-xs font-semibold">✓ Verified Guest</span>
                      )}
                      <span className="text-[#F8F5F0]/30 text-xs">•</span>
                      <span className="text-[#F8F5F0]/40 text-xs">{t.date}</span>
                      {t.source && (
                        <>
                          <span className="text-[#F8F5F0]/30 text-xs">•</span>
                          <span className="text-[#F8F5F0]/40 text-xs">{t.source}</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation */}
            <div
              className="flex items-center justify-between mt-8"
              onMouseEnter={() => setIsAutoPlaying(false)}
              onMouseLeave={() => setIsAutoPlaying(true)}
            >
              <button
                onClick={prev}
                aria-label="Previous review"
                className="p-3 rounded-full bg-[#1a1a1a] border border-[#F8F5F0]/10 text-[#F8F5F0]/60 hover:text-[#D4AF37] hover:border-[#D4AF37]/30 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
              >
                <FiChevronLeft size={20} />
              </button>

              {/* Dots */}
              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i); }}
                    aria-label={`Go to review ${i + 1}`}
                    className={`rounded-full transition-all duration-300 focus:outline-none ${
                      i === current
                        ? "w-8 h-2 bg-[#D4AF37]"
                        : "w-2 h-2 bg-[#F8F5F0]/20 hover:bg-[#D4AF37]/40"
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={next}
                aria-label="Next review"
                className="p-3 rounded-full bg-[#1a1a1a] border border-[#F8F5F0]/10 text-[#F8F5F0]/60 hover:text-[#D4AF37] hover:border-[#D4AF37]/30 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
              >
                <FiChevronRight size={20} />
              </button>
            </div>
          </div>

          {/* All Reviews Cards (mini) */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-12">
            {testimonials.slice(0, 6).map((review, i) => (
              <motion.button
                key={review.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i); }}
                className={`text-left p-4 rounded-2xl border transition-all duration-300 cursor-pointer focus:outline-none ${
                  i === current
                    ? "border-[#D4AF37]/30 bg-[#D4AF37]/5"
                    : "border-[#F8F5F0]/5 bg-[#1a1a1a] hover:border-[#D4AF37]/15"
                }`}
              >
                <div className="flex gap-0.5 mb-2">
                  {[...Array(review.rating)].map((_, j) => (
                    <HiStar key={j} className="text-[#D4AF37]" size={12} />
                  ))}
                </div>
                <p className="text-[#F8F5F0]/60 text-xs line-clamp-2 leading-relaxed">
                  "{review.review}"
                </p>
                <p className="text-[#F8F5F0]/40 text-xs mt-2 font-medium">{review.name}</p>
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
