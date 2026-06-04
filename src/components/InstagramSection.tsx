"use client";

import { motion } from "framer-motion";
import { FaInstagram } from "react-icons/fa";
import { staggerContainer, scaleIn } from "@/lib/animations";

const instagramPosts = [
  {
    id: "ig1",
    image: "https://images.pexels.com/photos/8112891/pexels-photo-8112891.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=400&w=400",
    likes: "2.4k",
    caption: "Tonight's scallop creation 🔥",
  },
  {
    id: "ig2",
    image: "https://images.pexels.com/photos/17035085/pexels-photo-17035085.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=400&w=400",
    likes: "1.8k",
    caption: "Art on a plate ✨",
  },
  {
    id: "ig3",
    image: "https://images.pexels.com/photos/34723813/pexels-photo-34723813.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=400",
    likes: "3.1k",
    caption: "Setting the stage for a perfect evening 🥂",
  },
  {
    id: "ig4",
    image: "https://images.pexels.com/photos/14633306/pexels-photo-14633306.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=400&w=400",
    likes: "986",
    caption: "The perfect latte to start your day ☕",
  },
  {
    id: "ig5",
    image: "https://images.pexels.com/photos/27647972/pexels-photo-27647972.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=400&w=400",
    likes: "2.2k",
    caption: "Wood-fired perfection 🍕",
  },
  {
    id: "ig6",
    image: "https://images.pexels.com/photos/8084688/pexels-photo-8084688.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=400&w=400",
    likes: "1.5k",
    caption: "Happy hour done right 🍷",
  },
];

export default function InstagramSection() {
  return (
    <section
      className="py-24 md:py-32 bg-[#121212] relative overflow-hidden"
      aria-label="Instagram feed"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 via-pink-500 to-orange-400 flex items-center justify-center">
              <FaInstagram size={20} className="text-white" />
            </div>
            <span className="text-[#D4AF37] text-xs tracking-[0.3em] uppercase font-semibold">@flavorclubnyc</span>
          </div>
          <h2
            className="text-4xl sm:text-5xl font-bold text-[#F8F5F0] mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Follow Our
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] to-[#B8962E]"> Journey</span>
          </h2>
          <p className="text-[#F8F5F0]/50 max-w-xl mx-auto">
            Behind every extraordinary dish is an extraordinary story. Follow us for daily culinary inspiration.
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3"
        >
          {instagramPosts.map((post, index) => (
            <motion.a
              key={post.id}
              variants={scaleIn}
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={post.caption}
              whileHover={{ scale: 1.02 }}
              className={`group relative overflow-hidden rounded-2xl aspect-square focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
                index === 0 || index === 4 ? "md:col-span-1 lg:col-span-1" : ""
              }`}
            >
              <img
                src={post.image}
                alt={post.caption}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-[#121212]/0 group-hover:bg-[#121212]/70 transition-all duration-300 flex flex-col items-center justify-center gap-2 opacity-0 group-hover:opacity-100">
                <FaInstagram size={28} className="text-white" />
                <p className="text-white text-xs font-bold">❤️ {post.likes}</p>
                <p className="text-white/70 text-xs text-center px-2 line-clamp-2">{post.caption}</p>
              </div>
              {/* Instagram gradient border on hover */}
              <div className="absolute inset-0 rounded-2xl ring-0 group-hover:ring-2 group-hover:ring-pink-400/40 transition-all duration-300" />
            </motion.a>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-10"
        >
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400 text-white font-bold rounded-full text-sm hover:shadow-xl hover:shadow-pink-500/20 hover:-translate-y-0.5 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-pink-400"
          >
            <FaInstagram size={18} />
            Follow @flavorclubnyc
          </a>
        </motion.div>
      </div>
    </section>
  );
}
