"use client";

import { motion } from "framer-motion";
import { fadeInUp } from "@/lib/animations";

interface SectionTitleProps {
  eyebrow?: string;
  title: string;
  highlight?: string;
  subtitle?: string;
  center?: boolean;
  light?: boolean;
}

export default function SectionTitle({
  eyebrow,
  title,
  highlight,
  subtitle,
  center = true,
  light = false,
}: SectionTitleProps) {
  return (
    <motion.div
      variants={fadeInUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      className={`${center ? "text-center" : "text-left"} mb-12 md:mb-16`}
    >
      {eyebrow && (
        <div className={`inline-flex items-center gap-2 mb-4 ${center ? "justify-center" : ""}`}>
          <span className="w-8 h-px bg-[#D4AF37]" />
          <span className="text-[#D4AF37] text-xs tracking-[0.3em] uppercase font-semibold">
            {eyebrow}
          </span>
          <span className="w-8 h-px bg-[#D4AF37]" />
        </div>
      )}
      <h2
        className={`text-4xl sm:text-5xl md:text-6xl font-bold leading-tight mb-4 ${
          light ? "text-[#F8F5F0]" : "text-[#F8F5F0]"
        }`}
        style={{ fontFamily: "'Playfair Display', serif" }}
      >
        {title}
        {highlight && (
          <>
            {" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] to-[#B8962E]">
              {highlight}
            </span>
          </>
        )}
      </h2>
      {subtitle && (
        <p className="text-[#F8F5F0]/60 text-lg max-w-2xl mx-auto leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
