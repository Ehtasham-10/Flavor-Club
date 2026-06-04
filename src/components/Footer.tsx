"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { FaInstagram, FaFacebook, FaTwitter, FaWhatsapp, FaYelp, FaTripadvisor } from "react-icons/fa";
import { FiMail, FiArrowRight } from "react-icons/fi";

const quickLinks = {
  "Explore": ["Menu", "Chef's Special", "Gallery", "About Us"],
  "Visit": ["Reservations", "Contact", "Hours & Location", "Private Events"],
  "Info": ["FAQs", "Delivery & Takeaway", "Dietary Info", "Reviews"],
};

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
    }
  };

  const handleNavClick = (section: string) => {
    const map: Record<string, string> = {
      "Menu": "#menu",
      "Chef's Special": "#chefs-special",
      "Gallery": "#gallery",
      "About Us": "#about",
      "Reservations": "#reservations",
      "Contact": "#contact",
      "FAQs": "#contact",
      "Reviews": "#reviews",
    };
    const href = map[section];
    if (href) {
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer
      className="bg-[#0a0a0a] border-t border-[#D4AF37]/10 relative overflow-hidden"
      role="contentinfo"
    >
      {/* Top glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-[#D4AF37]/20 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12 py-16">
          {/* Brand */}
          <div className="col-span-2 md:col-span-4 lg:col-span-2">
            {/* Logo */}
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#B8962E] flex items-center justify-center shadow-lg">
                <span className="text-[#121212] font-bold">FC</span>
              </div>
              <div>
                <p
                  className="text-[#F8F5F0] font-bold text-2xl tracking-widest leading-none"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  FLAVOR
                </p>
                <p className="text-[#D4AF37] text-xs tracking-[0.4em] uppercase leading-none mt-0.5">
                  Club
                </p>
              </div>
            </div>
            <p className="text-[#F8F5F0]/50 text-sm leading-relaxed mb-6 max-w-xs">
              Where extraordinary flavors meet timeless elegance. An experience that transcends dining — a journey for the senses.
            </p>

            {/* Newsletter */}
            <div className="mb-6">
              <p className="text-[#F8F5F0]/60 text-xs uppercase tracking-widest font-semibold mb-3">
                Stay in the Loop
              </p>
              {subscribed ? (
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-[#D4AF37] text-sm font-semibold"
                >
                  ✓ Thank you for subscribing!
                </motion.p>
              ) : (
                <form onSubmit={handleSubscribe} className="flex gap-2">
                  <div className="flex-1 flex items-center gap-2 bg-[#1a1a1a] border border-[#F8F5F0]/10 rounded-full px-4 py-2.5 focus-within:border-[#D4AF37]/40 transition-all duration-200">
                    <FiMail size={14} className="text-[#F8F5F0]/30" />
                    <input
                      type="email"
                      placeholder="Your email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="bg-transparent text-[#F8F5F0] text-sm placeholder-[#F8F5F0]/20 outline-none flex-1"
                      aria-label="Email for newsletter"
                    />
                  </div>
                  <button
                    type="submit"
                    aria-label="Subscribe"
                    className="w-10 h-10 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#B8962E] flex items-center justify-center text-[#121212] hover:shadow-lg hover:shadow-[#D4AF37]/20 transition-all duration-200 flex-shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
                  >
                    <FiArrowRight size={16} />
                  </button>
                </form>
              )}
            </div>

            {/* Social */}
            <div className="flex gap-2">
              {[
                { icon: <FaInstagram size={16} />, href: "#", label: "Instagram" },
                { icon: <FaFacebook size={16} />, href: "#", label: "Facebook" },
                { icon: <FaTwitter size={16} />, href: "#", label: "Twitter" },
                { icon: <FaWhatsapp size={16} />, href: "https://wa.me/15551234567", label: "WhatsApp" },
                { icon: <FaYelp size={16} />, href: "#", label: "Yelp" },
                { icon: <FaTripadvisor size={16} />, href: "#", label: "TripAdvisor" },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-9 h-9 rounded-xl bg-[#1a1a1a] border border-[#F8F5F0]/5 flex items-center justify-center text-[#F8F5F0]/40 hover:text-[#D4AF37] hover:border-[#D4AF37]/20 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          {Object.entries(quickLinks).map(([title, links]) => (
            <div key={title}>
              <p className="text-[#F8F5F0]/40 text-xs uppercase tracking-widest font-semibold mb-4">{title}</p>
              <ul className="space-y-2.5" role="list">
                {links.map((link) => (
                  <li key={link}>
                    <button
                      onClick={() => handleNavClick(link)}
                      className="text-[#F8F5F0]/60 text-sm hover:text-[#D4AF37] transition-colors duration-200 focus:outline-none text-left"
                    >
                      {link}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-[#F8F5F0]/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[#F8F5F0]/30 text-xs text-center sm:text-left">
            © {new Date().getFullYear()} Flavor Club. All rights reserved. Crafted with ❤️ in New York.
          </p>
          <div className="flex gap-4">
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((item) => (
              <a
                key={item}
                href="#"
                className="text-[#F8F5F0]/30 text-xs hover:text-[#D4AF37] transition-colors duration-200 focus:outline-none focus-visible:underline"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
