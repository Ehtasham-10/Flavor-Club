"use client";

import { motion } from "framer-motion";
import { offers } from "@/data/offers";
import { useCountdown } from "@/hooks/useCountdown";
import SectionTitle from "./SectionTitle";
import { staggerContainer, scaleIn } from "@/lib/animations";

function CountdownBadge({ targetDate }: { targetDate: Date }) {
  const { hours, minutes, seconds } = useCountdown(targetDate);

  return (
    <div className="flex items-center gap-2">
      <span className="text-[#F8F5F0]/50 text-xs uppercase tracking-widest">Ends in:</span>
      <div className="flex gap-1.5 items-center">
        {[
          { val: hours, label: "h" },
          { val: minutes, label: "m" },
          { val: seconds, label: "s" },
        ].map(({ val, label }, i) => (
          <span key={i} className="flex items-center gap-0.5">
            <span className="bg-[#D4AF37] text-[#121212] font-bold text-xs px-1.5 py-0.5 rounded font-mono min-w-[1.75rem] text-center">
              {String(val).padStart(2, "0")}
            </span>
            <span className="text-[#F8F5F0]/40 text-xs">{label}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export default function OffersSection() {
  return (
    <section
      className="py-24 md:py-32 bg-[#0d0d0d] relative overflow-hidden"
      aria-label="Today's Offers"
    >
      {/* Radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full bg-[#D4AF37]/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Limited Time Offers"
          title="Today's"
          highlight="Exclusive Deals"
          subtitle="Seasonal specials and limited-time promotions, crafted to delight. Don't miss these fleeting moments of indulgence."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-6"
        >
          {offers.map((offer) => (
            <motion.article
              key={offer.id}
              variants={scaleIn}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className="group relative rounded-3xl overflow-hidden border border-[#F8F5F0]/5 hover:border-[#D4AF37]/20 transition-all duration-400 shadow-xl hover:shadow-2xl hover:shadow-[#D4AF37]/5"
            >
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={offer.image}
                  alt={offer.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-[#121212]/50 to-transparent" />

                {/* Discount badge */}
                <div className="absolute top-4 right-4">
                  <motion.div
                    animate={{ rotate: [0, -3, 3, 0] }}
                    transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                    className="bg-gradient-to-r from-[#D4AF37] to-[#B8962E] text-[#121212] font-black text-sm px-3 py-2 rounded-2xl shadow-lg"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {offer.discount}
                  </motion.div>
                </div>

                {/* Limited badge */}
                {offer.badge && (
                  <div className="absolute top-4 left-4">
                    <span className="bg-[#121212]/80 backdrop-blur-sm text-[#D4AF37] text-xs font-semibold px-3 py-1.5 rounded-full border border-[#D4AF37]/30">
                      {offer.badge}
                    </span>
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="bg-[#1a1a1a] p-6">
                <h3
                  className="text-xl font-bold text-[#F8F5F0] mb-2 group-hover:text-[#D4AF37] transition-colors duration-300"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {offer.title}
                </h3>
                <p className="text-[#F8F5F0]/50 text-sm leading-relaxed mb-4">
                  {offer.description}
                </p>

                {/* Countdown */}
                <div className="flex items-center justify-between mb-5 pb-4 border-b border-[#F8F5F0]/5">
                  <CountdownBadge targetDate={offer.validUntil} />
                </div>

                <button
                  onClick={() => {
                    document.querySelector("#reservations")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="w-full py-3 border border-[#D4AF37]/30 text-[#D4AF37] text-sm font-semibold rounded-full hover:bg-[#D4AF37]/10 hover:border-[#D4AF37] transition-all duration-200 tracking-wide focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
                >
                  Claim This Offer →
                </button>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
