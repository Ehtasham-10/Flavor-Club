"use client";

import { motion } from "framer-motion";
import { FiMapPin, FiPhone, FiMail, FiClock } from "react-icons/fi";
import { FaWhatsapp, FaInstagram, FaFacebook, FaTwitter } from "react-icons/fa";
import SectionTitle from "./SectionTitle";
import { fadeInLeft, fadeInRight } from "@/lib/animations";

const contactInfo = [
  {
    icon: <FiMapPin size={18} />,
    label: "Address",
    lines: ["123 Gourmet Boulevard", "New York, NY 10001"],
    href: "https://maps.google.com",
  },
  {
    icon: <FiPhone size={18} />,
    label: "Phone",
    lines: ["+1 (555) 123-4567"],
    href: "tel:+15551234567",
  },
  {
    icon: <FiMail size={18} />,
    label: "Email",
    lines: ["hello@flavorclub.com"],
    href: "mailto:hello@flavorclub.com",
  },
  {
    icon: <FiClock size={18} />,
    label: "Hours",
    lines: ["Mon–Thu: 11AM–11PM", "Fri–Sat: 11AM–1AM", "Sun: 12PM–10PM"],
    href: null,
  },
];

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="py-24 md:py-32 bg-[#121212] relative overflow-hidden"
      aria-label="Contact section"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Get in Touch"
          title="We'd Love to"
          highlight="Hear from You"
          subtitle="Whether it's a reservation, a private event inquiry, or simply a hello — our team is ready to assist."
        />

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Cards */}
          <motion.div
            variants={fadeInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-4"
          >
            {contactInfo.map((info) => (
              <div
                key={info.label}
                className="flex gap-4 p-5 bg-[#1a1a1a] rounded-2xl border border-[#F8F5F0]/5 hover:border-[#D4AF37]/15 transition-all duration-300 group"
              >
                <div className="w-10 h-10 rounded-xl bg-[#D4AF37]/10 border border-[#D4AF37]/20 flex items-center justify-center text-[#D4AF37] flex-shrink-0 group-hover:bg-[#D4AF37]/20 transition-all duration-300">
                  {info.icon}
                </div>
                <div>
                  <p className="text-[#F8F5F0]/40 text-xs uppercase tracking-widest mb-1">{info.label}</p>
                  {info.lines.map((line) => (
                    info.href ? (
                      <a
                        key={line}
                        href={info.href}
                        target={info.href.startsWith("http") ? "_blank" : undefined}
                        rel={info.href.startsWith("http") ? "noopener noreferrer" : undefined}
                        className="block text-[#F8F5F0] font-medium hover:text-[#D4AF37] transition-colors duration-200"
                      >
                        {line}
                      </a>
                    ) : (
                      <p key={line} className="text-[#F8F5F0] font-medium">{line}</p>
                    )
                  ))}
                </div>
              </div>
            ))}

            {/* Social Media */}
            <div className="p-5 bg-[#1a1a1a] rounded-2xl border border-[#F8F5F0]/5">
              <p className="text-[#F8F5F0]/40 text-xs uppercase tracking-widest mb-4">Follow Us</p>
              <div className="flex gap-3">
                {[
                  { icon: <FaInstagram size={18} />, href: "#", label: "Instagram", color: "hover:text-pink-400 hover:border-pink-400/30" },
                  { icon: <FaFacebook size={18} />, href: "#", label: "Facebook", color: "hover:text-blue-400 hover:border-blue-400/30" },
                  { icon: <FaTwitter size={18} />, href: "#", label: "Twitter", color: "hover:text-sky-400 hover:border-sky-400/30" },
                  { icon: <FaWhatsapp size={18} />, href: "https://wa.me/15551234567", label: "WhatsApp", color: "hover:text-green-400 hover:border-green-400/30" },
                ].map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className={`w-10 h-10 rounded-xl bg-[#252525] border border-[#F8F5F0]/10 flex items-center justify-center text-[#F8F5F0]/50 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${social.color}`}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* WhatsApp CTA */}
            <a
              href="https://wa.me/15551234567?text=Hello%20Flavor%20Club!%20I%20would%20like%20to%20inquire%20about%20a%20reservation."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 w-full px-6 py-4 bg-green-500/10 border border-green-500/20 text-green-400 rounded-2xl font-semibold text-sm hover:bg-green-500/20 hover:border-green-500/40 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500"
            >
              <FaWhatsapp size={22} />
              <div>
                <p className="font-bold">Chat with Us on WhatsApp</p>
                <p className="text-green-400/60 text-xs font-normal">Typically replies within minutes</p>
              </div>
              <span className="ml-auto">→</span>
            </a>
          </motion.div>

          {/* Map */}
          <motion.div
            variants={fadeInRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="relative h-[500px] rounded-3xl overflow-hidden border border-[#F8F5F0]/5"
          >
            {/* Interactive map placeholder with styled design */}
            <div className="absolute inset-0 bg-[#1a1a1a]">
              <img
                src="https://images.pexels.com/photos/20184685/pexels-photo-20184685.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=500&w=700"
                alt="Restaurant location"
                className="w-full h-full object-cover opacity-30"
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
                {/* Simulated map pin */}
                <div className="relative">
                  <div className="w-16 h-16 rounded-full bg-[#D4AF37]/20 border-2 border-[#D4AF37] flex items-center justify-center animate-pulse">
                    <FiMapPin size={28} className="text-[#D4AF37]" />
                  </div>
                  <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-3 h-3 bg-[#D4AF37] rotate-45" />
                </div>
                <div className="text-center bg-[#0d0d0d]/80 backdrop-blur-sm px-6 py-4 rounded-2xl border border-[#D4AF37]/20">
                  <p
                    className="text-[#F8F5F0] font-bold text-lg mb-1"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    Flavor Club
                  </p>
                  <p className="text-[#F8F5F0]/50 text-sm">123 Gourmet Boulevard</p>
                  <p className="text-[#F8F5F0]/50 text-sm">New York, NY 10001</p>
                </div>
                <a
                  href="https://maps.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 bg-gradient-to-r from-[#D4AF37] to-[#B8962E] text-[#121212] font-bold rounded-full text-sm hover:shadow-lg hover:shadow-[#D4AF37]/20 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
                >
                  Open in Google Maps
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
