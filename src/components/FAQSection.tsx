"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiPlus, FiMinus } from "react-icons/fi";
import { faqs } from "@/data/faqs";
import SectionTitle from "./SectionTitle";

export default function FAQSection() {
  const [openId, setOpenId] = useState<string | null>("faq-1");

  const toggle = (id: string) => setOpenId(openId === id ? null : id);

  return (
    <section
      className="py-24 md:py-32 bg-[#0d0d0d] relative overflow-hidden"
      aria-label="Frequently asked questions"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle
          eyebrow="Have Questions?"
          title="Everything You"
          highlight="Need to Know"
          subtitle="We've answered the most common questions to help you plan your perfect visit."
        />

        <div
          className="space-y-3"
          role="list"
          aria-label="FAQ items"
        >
          {faqs.map((faq, i) => (
            <motion.div
              key={faq.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className={`rounded-2xl border transition-all duration-300 ${
                openId === faq.id
                  ? "border-[#D4AF37]/20 bg-[#1a1a1a]"
                  : "border-[#F8F5F0]/5 bg-[#1a1a1a] hover:border-[#D4AF37]/10"
              }`}
              role="listitem"
            >
              <button
                onClick={() => toggle(faq.id)}
                aria-expanded={openId === faq.id}
                aria-controls={`faq-answer-${faq.id}`}
                className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded-2xl"
              >
                <span
                  className={`font-semibold text-sm sm:text-base transition-colors duration-200 ${
                    openId === faq.id ? "text-[#D4AF37]" : "text-[#F8F5F0]"
                  }`}
                  style={{ fontFamily: openId === faq.id ? "'Playfair Display', serif" : "inherit" }}
                >
                  {faq.question}
                </span>
                <span
                  className={`flex-shrink-0 w-7 h-7 rounded-full border flex items-center justify-center transition-all duration-300 ${
                    openId === faq.id
                      ? "border-[#D4AF37] bg-[#D4AF37] text-[#121212]"
                      : "border-[#F8F5F0]/10 text-[#F8F5F0]/40"
                  }`}
                >
                  {openId === faq.id ? <FiMinus size={13} /> : <FiPlus size={13} />}
                </span>
              </button>

              <AnimatePresence>
                {openId === faq.id && (
                  <motion.div
                    id={`faq-answer-${faq.id}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    className="overflow-hidden"
                    role="region"
                  >
                    <div className="px-6 pb-5 pt-0">
                      <div className="w-full h-px bg-[#D4AF37]/10 mb-4" />
                      <p className="text-[#F8F5F0]/60 text-sm leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 text-center p-8 rounded-3xl bg-[#1a1a1a] border border-[#D4AF37]/10"
        >
          <p className="text-[#F8F5F0]/60 mb-4">
            Still have questions? We're here to help.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="tel:+15551234567"
              className="px-6 py-3 bg-gradient-to-r from-[#D4AF37] to-[#B8962E] text-[#121212] font-bold rounded-full text-sm hover:shadow-lg hover:shadow-[#D4AF37]/20 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
            >
              📞 Call Us Now
            </a>
            <a
              href="https://wa.me/15551234567?text=Hello%20Flavor%20Club!%20I%20have%20a%20question."
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 border border-green-500/30 text-green-400 font-semibold rounded-full text-sm hover:bg-green-500/10 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500"
            >
              💬 WhatsApp Us
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
