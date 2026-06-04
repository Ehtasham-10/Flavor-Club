"use client";

import { motion } from "framer-motion";
import { fadeInUp, fadeInLeft, fadeInRight, staggerContainer } from "@/lib/animations";
import SectionTitle from "./SectionTitle";

const values = [
  { icon: "🌿", title: "Farm to Table", description: "We partner directly with local farms and artisan producers to ensure the freshest, most sustainable ingredients." },
  { icon: "🔥", title: "Culinary Mastery", description: "Our chefs trained at Michelin-starred kitchens across Europe and Asia, bringing world-class technique to every dish." },
  { icon: "🍷", title: "Curated Pairings", description: "Our award-winning sommelier hand-selects wines and cocktails to complement and elevate every course." },
  { icon: "✨", title: "Exceptional Service", description: "We believe hospitality is an art. Every team member is trained to anticipate and exceed your every expectation." },
];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="py-24 md:py-32 bg-[#0d0d0d] relative overflow-hidden"
      aria-label="About section"
    >
      {/* Decorative elements */}
      <div className="absolute inset-0 opacity-5 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle at 20% 50%, #D4AF37 0%, transparent 60%), radial-gradient(circle at 80% 20%, #D4AF37 0%, transparent 40%)`,
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Story Grid */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
          {/* Left - Image Collage */}
          <motion.div
            variants={fadeInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative aspect-square max-w-lg mx-auto lg:mx-0">
              {/* Main image */}
              <div className="absolute inset-0 rounded-3xl overflow-hidden">
                <img
                  src="https://images.pexels.com/photos/20184685/pexels-photo-20184685.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200"
                  alt="Flavor Club restaurant interior"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-[#D4AF37]/10 to-transparent" />
              </div>

              {/* Floating accent card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="absolute -bottom-8 -right-8 bg-[#1a1a1a] border border-[#D4AF37]/20 rounded-2xl p-5 shadow-2xl backdrop-blur-sm"
              >
                <div className="flex items-center gap-4">
                  <div className="text-center">
                    <p className="text-4xl font-bold text-[#D4AF37]"
                      style={{ fontFamily: "'Playfair Display', serif" }}>12</p>
                    <p className="text-[#F8F5F0]/50 text-xs tracking-widest uppercase mt-1">Years</p>
                  </div>
                  <div className="w-px h-12 bg-[#D4AF37]/20" />
                  <div className="text-center">
                    <p className="text-4xl font-bold text-[#D4AF37]"
                      style={{ fontFamily: "'Playfair Display', serif" }}>3</p>
                    <p className="text-[#F8F5F0]/50 text-xs tracking-widest uppercase mt-1">Awards</p>
                  </div>
                  <div className="w-px h-12 bg-[#D4AF37]/20" />
                  <div className="text-center">
                    <p className="text-4xl font-bold text-[#D4AF37]"
                      style={{ fontFamily: "'Playfair Display', serif" }}>50K</p>
                    <p className="text-[#F8F5F0]/50 text-xs tracking-widest uppercase mt-1">Guests</p>
                  </div>
                </div>
              </motion.div>

              {/* Gold border accent */}
              <div className="absolute -top-4 -left-4 w-24 h-24 border-t-2 border-l-2 border-[#D4AF37]/40 rounded-tl-3xl" />
              <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-2 border-r-2 border-[#D4AF37]/40 rounded-br-3xl" />
            </div>
          </motion.div>

          {/* Right - Story */}
          <motion.div
            variants={fadeInRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex flex-col gap-6"
          >
            <div className="flex items-center gap-2">
              <span className="w-8 h-px bg-[#D4AF37]" />
              <span className="text-[#D4AF37] text-xs tracking-[0.3em] uppercase font-semibold">Our Story</span>
            </div>
            <h2
              className="text-4xl sm:text-5xl font-bold text-[#F8F5F0] leading-tight"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Born from a Passion
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] to-[#B8962E]">
                for Perfect Flavors
              </span>
            </h2>
            <div className="space-y-4 text-[#F8F5F0]/60 leading-relaxed">
              <p>
                Flavor Club was founded in 2012 with a singular vision: to create a dining destination where every guest feels like royalty. What began as a small dining room with eight tables has evolved into one of the city's most beloved fine-dining establishments.
              </p>
              <p>
                Our culinary philosophy is rooted in the belief that extraordinary food requires extraordinary ingredients. We work exclusively with artisan suppliers, heritage farmers, and sustainable fisheries to source only what is seasonal, ethical, and superlative in quality.
              </p>
              <p>
                Each visit to Flavor Club is a curated journey through flavors, textures, and memories. Whether you're joining us for a business luncheon, a romantic dinner, or a grand family celebration, we are honored to be part of your story.
              </p>
            </div>
            <button
              onClick={() => {
                document.querySelector("#reservations")?.scrollIntoView({ behavior: "smooth" });
              }}
              className="self-start flex items-center gap-3 px-8 py-3.5 bg-gradient-to-r from-[#D4AF37] to-[#B8962E] text-[#121212] font-bold rounded-full hover:shadow-lg hover:shadow-[#D4AF37]/20 hover:-translate-y-0.5 transition-all duration-300 text-sm tracking-wide"
            >
              Reserve Your Table
              <span className="text-[#121212]/60">→</span>
            </button>
          </motion.div>
        </div>

        {/* Chef Profile */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
          <motion.div
            variants={fadeInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="order-2 lg:order-1"
          >
            <div className="flex items-center gap-2 mb-4">
              <span className="w-8 h-px bg-[#D4AF37]" />
              <span className="text-[#D4AF37] text-xs tracking-[0.3em] uppercase font-semibold">Meet the Maestro</span>
            </div>
            <h2
              className="text-4xl sm:text-5xl font-bold text-[#F8F5F0] leading-tight mb-6"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Chef Marco
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] to-[#B8962E]">
                DeLuca
              </span>
            </h2>
            <div className="space-y-4 text-[#F8F5F0]/60 leading-relaxed mb-6">
              <p>
                With over 20 years of culinary mastery, Chef Marco DeLuca has earned his reputation as one of the most innovative chefs working today. Trained under legendary Michelin-starred mentors in Lyon and Tokyo, his cuisine is a masterful dialogue between classical French technique and modern Asian precision.
              </p>
              <p>
                "Food is the highest form of art," Chef Marco says. "Every plate that leaves my kitchen is a statement — a promise to the guest that I have given everything." His philosophy drives every team member at Flavor Club to pursue perfection, relentlessly.
              </p>
            </div>
            <div className="flex gap-6">
              {[
                { number: "20+", label: "Years Experience" },
                { number: "3", label: "Michelin Stars" },
                { number: "12", label: "Countries Trained" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <p className="text-2xl font-bold text-[#D4AF37]"
                    style={{ fontFamily: "'Playfair Display', serif" }}>
                    {stat.number}
                  </p>
                  <p className="text-[#F8F5F0]/40 text-xs tracking-wide mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            variants={fadeInRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="order-1 lg:order-2"
          >
            <div className="relative aspect-[4/5] max-w-sm mx-auto">
              <div className="absolute inset-0 rounded-3xl overflow-hidden">
                <img
                  src="https://images.pexels.com/photos/4253319/pexels-photo-4253319.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
                  alt="Chef Marco DeLuca"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d0d]/40 to-transparent" />
              </div>
              <div className="absolute -bottom-4 -left-4 w-24 h-24 border-b-2 border-l-2 border-[#D4AF37]/40 rounded-bl-3xl" />
              <div className="absolute -top-4 -right-4 w-24 h-24 border-t-2 border-r-2 border-[#D4AF37]/40 rounded-tr-3xl" />
            </div>
          </motion.div>
        </div>

        {/* Core Values */}
        <div>
          <SectionTitle
            eyebrow="Our Philosophy"
            title="What Makes Us"
            highlight="Different"
            subtitle="Four principles guide everything we create at Flavor Club."
          />
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {values.map((value) => (
              <motion.div
                key={value.title}
                variants={fadeInUp}
                className="group p-6 bg-[#1a1a1a] rounded-2xl border border-[#F8F5F0]/5 hover:border-[#D4AF37]/20 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-[#D4AF37]/5"
              >
                <div className="text-3xl mb-4">{value.icon}</div>
                <h3
                  className="text-lg font-bold text-[#F8F5F0] mb-2 group-hover:text-[#D4AF37] transition-colors duration-300"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {value.title}
                </h3>
                <p className="text-[#F8F5F0]/50 text-sm leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
