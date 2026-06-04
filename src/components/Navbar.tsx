"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiShoppingCart,
  FiPhone,
  FiMenu,
  FiX,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { useScrolled } from "@/hooks/useScrolled";
import { useCartStore } from "@/lib/cartStore";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Menu", href: "#menu" },
  { label: "About", href: "#about" },
  { label: "Gallery", href: "#gallery" },
  { label: "Chef's Special", href: "#chefs-special" },
  { label: "Reviews", href: "#reviews" },
  { label: "Reservations", href: "#reservations" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const scrolled = useScrolled(60);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { toggleCart, getTotalItems } = useCartStore();
  const totalItems = getTotalItems();

  // Close mobile menu on resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[#0a0a0a]/95 backdrop-blur-xl shadow-2xl border-b border-[#D4AF37]/10"
            : "bg-transparent"
        }`}
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <button
              onClick={() => handleNavClick("#home")}
              className="flex items-center gap-3 group focus:outline-none"
              aria-label="Flavor Club - Home"
            >
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#B8962E] flex items-center justify-center shadow-lg">
                  <span className="text-[#121212] font-bold text-sm tracking-tight">FC</span>
                </div>
                <div className="absolute inset-0 rounded-full bg-[#D4AF37] opacity-0 group-hover:opacity-30 blur-md transition-opacity duration-300" />
              </div>
              <div className="hidden sm:block">
                <p className="text-[#F8F5F0] font-bold text-xl tracking-widest leading-none"
                  style={{ fontFamily: "'Playfair Display', serif" }}>
                  FLAVOR
                </p>
                <p className="text-[#D4AF37] text-xs tracking-[0.4em] uppercase leading-none mt-0.5">
                  Club
                </p>
              </div>
            </button>

            {/* Desktop Nav Links */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className="px-3 py-2 text-[#F8F5F0]/70 hover:text-[#D4AF37] text-sm tracking-wide transition-colors duration-200 relative group focus:outline-none focus-visible:text-[#D4AF37]"
                >
                  {link.label}
                  <span className="absolute bottom-0 left-3 right-3 h-px bg-[#D4AF37] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                </button>
              ))}
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-3">
              {/* WhatsApp */}
              <a
                href="https://wa.me/15551234567?text=Hello%20Flavor%20Club!%20I%20would%20like%20to%20make%20a%20reservation."
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
                className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-full border border-green-500/30 text-green-400 hover:bg-green-500/10 hover:border-green-500/60 transition-all duration-200 text-sm"
              >
                <FaWhatsapp size={16} />
                <span className="hidden md:inline text-xs tracking-wide">WhatsApp</span>
              </a>

              {/* Phone */}
              <a
                href="tel:+15551234567"
                aria-label="Call us"
                className="hidden md:flex items-center gap-2 px-3 py-2 rounded-full border border-[#D4AF37]/30 text-[#D4AF37] hover:bg-[#D4AF37]/10 hover:border-[#D4AF37]/60 transition-all duration-200 text-sm"
              >
                <FiPhone size={14} />
                <span className="text-xs tracking-wide">Call</span>
              </a>

              {/* Cart */}
              <button
                onClick={toggleCart}
                aria-label={`Shopping cart with ${totalItems} items`}
                className="relative p-2.5 rounded-full border border-[#F8F5F0]/10 text-[#F8F5F0] hover:border-[#D4AF37]/50 hover:text-[#D4AF37] transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
              >
                <FiShoppingCart size={18} />
                {totalItems > 0 && (
                  <motion.span
                    key={totalItems}
                    initial={{ scale: 0.5 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-1 w-5 h-5 bg-[#D4AF37] rounded-full text-[#121212] text-xs font-bold flex items-center justify-center"
                  >
                    {totalItems > 9 ? "9+" : totalItems}
                  </motion.span>
                )}
              </button>

              {/* Reserve CTA */}
              <button
                onClick={() => handleNavClick("#reservations")}
                className="hidden sm:flex items-center px-5 py-2.5 bg-gradient-to-r from-[#D4AF37] to-[#B8962E] text-[#121212] text-sm font-semibold rounded-full hover:shadow-lg hover:shadow-[#D4AF37]/20 hover:-translate-y-0.5 transition-all duration-200 tracking-wide focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
              >
                Reserve Table
              </button>

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label="Toggle mobile menu"
                aria-expanded={mobileOpen}
                className="lg:hidden p-2.5 rounded-full border border-[#F8F5F0]/10 text-[#F8F5F0] hover:border-[#D4AF37]/50 hover:text-[#D4AF37] transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
              >
                {mobileOpen ? <FiX size={18} /> : <FiMenu size={18} />}
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-40 bg-[#121212]/80 backdrop-blur-sm"
              onClick={() => setMobileOpen(false)}
              aria-hidden="true"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 bottom-0 z-50 w-80 bg-[#0d0d0d] border-l border-[#D4AF37]/10 flex flex-col"
              role="dialog"
              aria-label="Mobile navigation menu"
            >
              <div className="flex items-center justify-between px-6 h-20 border-b border-[#D4AF37]/10">
                <span className="text-[#D4AF37] font-semibold tracking-widest text-sm">MENU</span>
                <button
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close menu"
                  className="p-2 text-[#F8F5F0]/60 hover:text-[#D4AF37] transition-colors"
                >
                  <FiX size={20} />
                </button>
              </div>
              <nav className="flex-1 overflow-y-auto py-8 px-6 flex flex-col gap-1">
                {navLinks.map((link, i) => (
                  <motion.button
                    key={link.href}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    onClick={() => handleNavClick(link.href)}
                    className="w-full text-left px-4 py-3.5 text-[#F8F5F0]/80 hover:text-[#D4AF37] hover:bg-[#D4AF37]/5 rounded-lg text-base tracking-wide transition-all duration-200 border border-transparent hover:border-[#D4AF37]/10 focus:outline-none"
                  >
                    {link.label}
                  </motion.button>
                ))}
              </nav>
              <div className="p-6 border-t border-[#D4AF37]/10 space-y-3">
                <a
                  href="https://wa.me/15551234567?text=Hello%20Flavor%20Club!"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 w-full px-4 py-3 bg-green-500/10 border border-green-500/20 text-green-400 rounded-full text-sm font-medium justify-center hover:bg-green-500/20 transition-all"
                >
                  <FaWhatsapp size={18} />
                  Chat on WhatsApp
                </a>
                <button
                  onClick={() => handleNavClick("#reservations")}
                  className="w-full px-4 py-3 bg-gradient-to-r from-[#D4AF37] to-[#B8962E] text-[#121212] rounded-full text-sm font-bold tracking-wide hover:shadow-lg hover:shadow-[#D4AF37]/20 transition-all"
                >
                  Reserve a Table
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
