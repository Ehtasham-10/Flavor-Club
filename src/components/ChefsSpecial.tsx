"use client";

import { motion } from "framer-motion";
import { FiShoppingCart } from "react-icons/fi";
import toast from "react-hot-toast";
import { menuItems } from "@/data/menu";
import { useCartStore } from "@/lib/cartStore";
import SectionTitle from "./SectionTitle";
import { fadeInUp, staggerContainer } from "@/lib/animations";

const specials = menuItems.filter((item) => item.isChefSpecial).slice(0, 3);

export default function ChefsSpecial() {
  const { addItem } = useCartStore();

  const handleAdd = (item: (typeof specials)[0]) => {
    addItem(item);
    toast.custom((t) => (
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: t.visible ? 1 : 0, y: t.visible ? 0 : 50 }}
        className="flex items-center gap-3 bg-[#1a1a1a] border border-[#D4AF37]/20 text-[#F8F5F0] px-5 py-3.5 rounded-2xl shadow-2xl"
      >
        <span className="text-[#D4AF37]">✓</span>
        <p className="text-sm font-semibold">{item.name} added to cart!</p>
      </motion.div>
    ), { duration: 2000 });
  };

  return (
    <section
      id="chefs-special"
      className="py-24 md:py-32 bg-[#121212] relative overflow-hidden"
      aria-label="Chef's Special section"
    >
      {/* Background texture */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `repeating-linear-gradient(45deg, #D4AF37 0px, #D4AF37 1px, transparent 0px, transparent 50%)`,
          backgroundSize: "20px 20px",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Chef Marco's Creations"
          title="Tonight's"
          highlight="Signature Dishes"
          subtitle="Masterpieces crafted with the world's finest ingredients, each dish a story of culinary passion."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="space-y-12"
        >
          {specials.map((item, index) => (
            <motion.article
              key={item.id}
              variants={fadeInUp}
              className={`group grid lg:grid-cols-2 gap-0 rounded-3xl overflow-hidden border border-[#F8F5F0]/5 hover:border-[#D4AF37]/15 transition-all duration-500 shadow-xl hover:shadow-2xl hover:shadow-[#D4AF37]/5 ${
                index % 2 === 1 ? "lg:grid-flow-dense" : ""
              }`}
            >
              {/* Image */}
              <div className={`relative overflow-hidden aspect-[16/9] lg:aspect-auto min-h-72 lg:min-h-[400px] ${
                index % 2 === 1 ? "lg:col-start-2" : ""
              }`}>
                <img
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#121212]/80 via-[#121212]/20 to-transparent" />
                {/* Price badge */}
                <div className="absolute top-6 right-6">
                  <div className="bg-[#D4AF37] text-[#121212] px-4 py-2 rounded-full font-bold text-lg shadow-lg"
                    style={{ fontFamily: "'Playfair Display', serif" }}>
                    ${item.price.toFixed(2)}
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className={`bg-[#1a1a1a] p-10 flex flex-col justify-center ${
                index % 2 === 1 ? "lg:col-start-1 lg:row-start-1" : ""
              }`}>
                <div className="mb-6">
                  <span className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#D4AF37]/10 border border-[#D4AF37]/20 text-[#D4AF37] text-xs font-semibold rounded-full mb-4 tracking-widest uppercase">
                    ✦ {item.badge}
                  </span>
                  <h3
                    className="text-3xl md:text-4xl font-bold text-[#F8F5F0] leading-tight mb-4"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {item.name}
                  </h3>
                  <p className="text-[#F8F5F0]/60 leading-relaxed text-lg">
                    {item.description}
                  </p>
                </div>

                {/* Dietary */}
                {item.dietary && item.dietary.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-6">
                    {item.dietary.map((tag) => (
                      <span key={tag} className="px-3 py-1 bg-[#252525] text-[#F8F5F0]/50 text-xs rounded-full border border-[#F8F5F0]/10">
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                <div className="flex items-center gap-4">
                  <button
                    onClick={() => handleAdd(item)}
                    className="flex items-center gap-2 px-6 py-3.5 bg-gradient-to-r from-[#D4AF37] to-[#B8962E] text-[#121212] font-bold rounded-full hover:shadow-xl hover:shadow-[#D4AF37]/20 hover:-translate-y-0.5 transition-all duration-300 text-sm tracking-wide focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
                    aria-label={`Add ${item.name} to cart`}
                  >
                    <FiShoppingCart size={16} />
                    Order Now
                  </button>
                  <div className="flex items-center gap-1 text-[#F8F5F0]/40">
                    <span className="text-[#D4AF37]">★★★★★</span>
                    <span className="text-xs ml-1">Chef's Recommendation</span>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
