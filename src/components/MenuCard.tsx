"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { FiMinus, FiPlus, FiShoppingCart } from "react-icons/fi";
import { HiStar } from "react-icons/hi";
import toast from "react-hot-toast";
import type { MenuItem } from "@/types";
import { useCartStore } from "@/lib/cartStore";
import { scaleIn } from "@/lib/animations";

interface MenuCardProps {
  item: MenuItem;
}

export default function MenuCard({ item }: MenuCardProps) {
  const [quantity, setQuantity] = useState(1);
  const [imageLoaded, setImageLoaded] = useState(false);
  const { addItem, openCart } = useCartStore();

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addItem(item);
    }
    toast.custom((t) => (
      <motion.div
        initial={{ opacity: 0, y: 50, scale: 0.9 }}
        animate={{ opacity: t.visible ? 1 : 0, y: t.visible ? 0 : 50, scale: t.visible ? 1 : 0.9 }}
        className="flex items-center gap-3 bg-[#1a1a1a] border border-[#D4AF37]/20 text-[#F8F5F0] px-5 py-3.5 rounded-2xl shadow-2xl"
      >
        <div className="w-8 h-8 rounded-full bg-[#D4AF37]/20 flex items-center justify-center">
          <FiShoppingCart className="text-[#D4AF37]" size={14} />
        </div>
        <div>
          <p className="text-sm font-semibold">{item.name}</p>
          <p className="text-xs text-[#F8F5F0]/50">Added to your cart successfully.</p>
        </div>
      </motion.div>
    ), { duration: 2500 });
    setQuantity(1);
  };

  return (
    <motion.article
      variants={scaleIn}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-30px" }}
      whileHover={{ y: -6, transition: { duration: 0.3 } }}
      className="group relative bg-[#1a1a1a] rounded-2xl overflow-hidden border border-[#F8F5F0]/5 hover:border-[#D4AF37]/20 transition-all duration-400 flex flex-col shadow-lg hover:shadow-2xl hover:shadow-[#D4AF37]/5"
    >
      {/* Image Container */}
      <div className="relative overflow-hidden aspect-[4/3]">
        {!imageLoaded && (
          <div className="absolute inset-0 bg-[#252525] animate-pulse" />
        )}
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          onLoad={() => setImageLoaded(true)}
          className={`w-full h-full object-cover transition-all duration-700 group-hover:scale-110 ${
            imageLoaded ? "opacity-100" : "opacity-0"
          }`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a] via-transparent opacity-60" />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {item.isPopular && (
            <span className="flex items-center gap-1 px-2.5 py-1 bg-[#D4AF37] text-[#121212] text-xs font-bold rounded-full tracking-wide">
              <HiStar size={10} />
              Popular
            </span>
          )}
          {item.isChefSpecial && (
            <span className="px-2.5 py-1 bg-[#121212]/80 backdrop-blur-sm text-[#D4AF37] text-xs font-semibold rounded-full border border-[#D4AF37]/40 tracking-wide">
              Chef's Special
            </span>
          )}
        </div>

        {item.badge && !item.isPopular && !item.isChefSpecial && (
          <span className="absolute top-3 left-3 px-2.5 py-1 bg-[#121212]/80 backdrop-blur-sm text-[#F8F5F0]/80 text-xs font-medium rounded-full border border-[#F8F5F0]/10">
            {item.badge}
          </span>
        )}

        {/* Price overlay */}
        <div className="absolute bottom-3 right-3">
          <span
            className="text-2xl font-bold text-[#D4AF37]"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            ${item.price.toFixed(2)}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex-1 flex flex-col gap-3">
        <div>
          <h3
            className="text-lg font-bold text-[#F8F5F0] mb-1.5 leading-tight group-hover:text-[#D4AF37] transition-colors duration-300"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {item.name}
          </h3>
          <p className="text-[#F8F5F0]/50 text-sm leading-relaxed line-clamp-2">
            {item.description}
          </p>
        </div>

        {/* Dietary Tags */}
        {item.dietary && item.dietary.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {item.dietary.map((tag) => (
              <span
                key={tag}
                className="px-2 py-0.5 bg-[#D4AF37]/10 border border-[#D4AF37]/20 text-[#D4AF37] text-xs rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Quantity & Cart */}
        <div className="flex items-center gap-3 mt-auto pt-3 border-t border-[#F8F5F0]/5">
          {/* Quantity Selector */}
          <div className="flex items-center gap-2 bg-[#252525] rounded-full px-1 py-1">
            <button
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              aria-label="Decrease quantity"
              className="w-7 h-7 rounded-full flex items-center justify-center text-[#F8F5F0]/60 hover:text-[#D4AF37] hover:bg-[#D4AF37]/10 transition-all duration-200 focus:outline-none"
            >
              <FiMinus size={13} />
            </button>
            <span className="text-[#F8F5F0] text-sm font-semibold w-4 text-center">
              {quantity}
            </span>
            <button
              onClick={() => setQuantity(quantity + 1)}
              aria-label="Increase quantity"
              className="w-7 h-7 rounded-full flex items-center justify-center text-[#F8F5F0]/60 hover:text-[#D4AF37] hover:bg-[#D4AF37]/10 transition-all duration-200 focus:outline-none"
            >
              <FiPlus size={13} />
            </button>
          </div>

          {/* Add to Cart */}
          <button
            onClick={handleAddToCart}
            className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-gradient-to-r from-[#D4AF37] to-[#B8962E] text-[#121212] text-xs font-bold rounded-full hover:shadow-lg hover:shadow-[#D4AF37]/20 hover:-translate-y-0.5 transition-all duration-200 tracking-wide focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
            aria-label={`Add ${item.name} to cart`}
          >
            <FiShoppingCart size={13} />
            Add to Cart
          </button>
        </div>
      </div>
    </motion.article>
  );
}
