"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiUser, FiPhone, FiMail, FiCalendar, FiClock, FiUsers, FiMessageSquare, FiCheck } from "react-icons/fi";
import type { Reservation } from "@/types";
import { fadeInLeft, fadeInRight } from "@/lib/animations";

const timeSlots = [
  "11:30 AM", "12:00 PM", "12:30 PM", "1:00 PM", "1:30 PM",
  "6:00 PM", "6:30 PM", "7:00 PM", "7:30 PM", "8:00 PM", "8:30 PM", "9:00 PM",
];

const guestOptions = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10+"];

const initialForm: Reservation = {
  name: "",
  phone: "",
  email: "",
  guests: 2,
  date: "",
  time: "",
  specialRequests: "",
};

interface FieldProps {
  label: string;
  icon: React.ReactNode;
  error?: string;
  children: React.ReactNode;
}

function Field({ label, icon, error, children }: FieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="flex items-center gap-2 text-[#F8F5F0]/60 text-xs uppercase tracking-widest font-semibold">
        <span className="text-[#D4AF37]">{icon}</span>
        {label}
      </label>
      {children}
      {error && (
        <p className="text-red-400 text-xs mt-0.5">{error}</p>
      )}
    </div>
  );
}

export default function ReservationSection() {
  const [form, setForm] = useState<Reservation>(initialForm);
  const [errors, setErrors] = useState<Partial<Record<keyof Reservation, string>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof Reservation, string>> = {};
    if (!form.name.trim()) newErrors.name = "Name is required";
    if (!form.phone.trim()) newErrors.phone = "Phone number is required";
    if (!/^\+?[\d\s\-()]{7,}$/.test(form.phone)) newErrors.phone = "Enter a valid phone number";
    if (!form.email.trim()) newErrors.email = "Email is required";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) newErrors.email = "Enter a valid email";
    if (!form.date) newErrors.date = "Please select a date";
    if (!form.time) newErrors.time = "Please select a time";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setIsLoading(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsLoading(false);
    setSubmitted(true);
  };

  const today = new Date().toISOString().split("T")[0];

  const inputClass =
    "w-full bg-[#252525] border border-[#F8F5F0]/10 text-[#F8F5F0] rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-[#D4AF37]/50 focus:ring-1 focus:ring-[#D4AF37]/30 transition-all duration-200 placeholder-[#F8F5F0]/20";

  return (
    <section
      id="reservations"
      className="py-24 md:py-32 bg-[#121212] relative overflow-hidden"
      aria-label="Reservations"
    >
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.pexels.com/photos/12181763/pexels-photo-12181763.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1080&w=1920"
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover opacity-10"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#121212] via-transparent to-[#121212]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-5 gap-16 items-start">
          {/* Left Info */}
          <motion.div
            variants={fadeInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="lg:col-span-2 lg:sticky lg:top-32"
          >
            <div className="flex items-center gap-2 mb-4">
              <span className="w-8 h-px bg-[#D4AF37]" />
              <span className="text-[#D4AF37] text-xs tracking-[0.3em] uppercase font-semibold">Reservations</span>
            </div>
            <h2
              className="text-4xl sm:text-5xl font-bold text-[#F8F5F0] leading-tight mb-6"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Reserve Your
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] to-[#B8962E]">
                Perfect Evening
              </span>
            </h2>
            <p className="text-[#F8F5F0]/60 leading-relaxed mb-8">
              Every reservation at Flavor Club is a promise — a promise of impeccable service, extraordinary cuisine, and memories that endure long after the last course.
            </p>

            {/* Info Cards */}
            <div className="space-y-3">
              {[
                { icon: "🕐", title: "Opening Hours", lines: ["Mon–Thu: 11AM–11PM", "Fri–Sat: 11AM–1AM", "Sun: 12PM–10PM"] },
                { icon: "📞", title: "Call to Reserve", lines: ["+1 (555) 123-4567"] },
                { icon: "👥", title: "Group Bookings", lines: ["For 8+ guests, please", "contact us directly"] },
              ].map((info) => (
                <div
                  key={info.title}
                  className="flex gap-4 p-4 bg-[#1a1a1a] rounded-2xl border border-[#F8F5F0]/5"
                >
                  <span className="text-2xl flex-shrink-0">{info.icon}</span>
                  <div>
                    <p className="text-[#F8F5F0] font-semibold text-sm mb-1">{info.title}</p>
                    {info.lines.map((line) => (
                      <p key={line} className="text-[#F8F5F0]/50 text-xs">{line}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            variants={fadeInRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="lg:col-span-3"
          >
            <div className="bg-[#1a1a1a] rounded-3xl p-8 md:p-10 border border-[#F8F5F0]/5 shadow-2xl">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="py-12 text-center flex flex-col items-center gap-6"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", damping: 15, delay: 0.1 }}
                      className="w-20 h-20 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/30 flex items-center justify-center"
                    >
                      <FiCheck className="text-[#D4AF37]" size={36} />
                    </motion.div>
                    <div>
                      <h3
                        className="text-3xl font-bold text-[#F8F5F0] mb-3"
                        style={{ fontFamily: "'Playfair Display', serif" }}
                      >
                        Reservation Confirmed!
                      </h3>
                      <p className="text-[#F8F5F0]/60 leading-relaxed mb-2">
                        Thank you, <span className="text-[#D4AF37] font-semibold">{form.name}</span>. We look forward to welcoming you on{" "}
                        <span className="text-[#D4AF37] font-semibold">{form.date}</span> at{" "}
                        <span className="text-[#D4AF37] font-semibold">{form.time}</span>.
                      </p>
                      <p className="text-[#F8F5F0]/40 text-sm">
                        A confirmation has been sent to {form.email}
                      </p>
                    </div>
                    <div className="bg-[#252525] rounded-2xl p-4 w-full text-left">
                      <p className="text-[#F8F5F0]/40 text-xs tracking-widest uppercase mb-1">Confirmation Number</p>
                      <p className="text-[#D4AF37] font-mono font-bold text-xl">
                        FC-{Math.random().toString(36).substring(2, 9).toUpperCase()}
                      </p>
                    </div>
                    <button
                      onClick={() => { setSubmitted(false); setForm(initialForm); }}
                      className="px-8 py-3 border border-[#D4AF37]/30 text-[#D4AF37] rounded-full text-sm hover:bg-[#D4AF37]/10 transition-all duration-200"
                    >
                      Make Another Reservation
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    onSubmit={handleSubmit}
                    className="space-y-5"
                    noValidate
                  >
                    <h3
                      className="text-2xl font-bold text-[#F8F5F0] mb-6"
                      style={{ fontFamily: "'Playfair Display', serif" }}
                    >
                      Book Your Table
                    </h3>

                    {/* Name & Phone */}
                    <div className="grid sm:grid-cols-2 gap-4">
                      <Field label="Full Name" icon={<FiUser size={12} />} error={errors.name}>
                        <input
                          type="text"
                          placeholder="Your full name"
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          className={`${inputClass} ${errors.name ? "border-red-400/50" : ""}`}
                          aria-required="true"
                          aria-invalid={!!errors.name}
                        />
                      </Field>
                      <Field label="Phone" icon={<FiPhone size={12} />} error={errors.phone}>
                        <input
                          type="tel"
                          placeholder="+1 (555) 000-0000"
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          className={`${inputClass} ${errors.phone ? "border-red-400/50" : ""}`}
                          aria-required="true"
                          aria-invalid={!!errors.phone}
                        />
                      </Field>
                    </div>

                    {/* Email */}
                    <Field label="Email Address" icon={<FiMail size={12} />} error={errors.email}>
                      <input
                        type="email"
                        placeholder="your@email.com"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className={`${inputClass} ${errors.email ? "border-red-400/50" : ""}`}
                        aria-required="true"
                        aria-invalid={!!errors.email}
                      />
                    </Field>

                    {/* Guests */}
                    <Field label="Number of Guests" icon={<FiUsers size={12} />}>
                      <div className="flex flex-wrap gap-2">
                        {guestOptions.map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => setForm({ ...form, guests: parseInt(opt) || 10 })}
                            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 focus:outline-none ${
                              (form.guests === parseInt(opt) || (opt === "10+" && form.guests >= 10))
                                ? "bg-[#D4AF37] text-[#121212] font-bold"
                                : "bg-[#252525] text-[#F8F5F0]/60 border border-[#F8F5F0]/10 hover:border-[#D4AF37]/30 hover:text-[#D4AF37]"
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </Field>

                    {/* Date & Time */}
                    <div className="grid sm:grid-cols-2 gap-4">
                      <Field label="Date" icon={<FiCalendar size={12} />} error={errors.date}>
                        <input
                          type="date"
                          min={today}
                          value={form.date}
                          onChange={(e) => setForm({ ...form, date: e.target.value })}
                          className={`${inputClass} ${errors.date ? "border-red-400/50" : ""} [color-scheme:dark]`}
                          aria-required="true"
                          aria-invalid={!!errors.date}
                        />
                      </Field>
                      <Field label="Time" icon={<FiClock size={12} />} error={errors.time}>
                        <select
                          value={form.time}
                          onChange={(e) => setForm({ ...form, time: e.target.value })}
                          className={`${inputClass} ${errors.time ? "border-red-400/50" : ""}`}
                          aria-required="true"
                          aria-invalid={!!errors.time}
                        >
                          <option value="" disabled>Select a time</option>
                          {timeSlots.map((slot) => (
                            <option key={slot} value={slot}>{slot}</option>
                          ))}
                        </select>
                      </Field>
                    </div>

                    {/* Special Requests */}
                    <Field label="Special Requests" icon={<FiMessageSquare size={12} />}>
                      <textarea
                        placeholder="Allergies, dietary requirements, special occasions, preferred seating..."
                        value={form.specialRequests}
                        onChange={(e) => setForm({ ...form, specialRequests: e.target.value })}
                        rows={3}
                        className={`${inputClass} resize-none`}
                      />
                    </Field>

                    {/* Submit */}
                    <button
                      type="submit"
                      disabled={isLoading}
                      className="w-full py-4 bg-gradient-to-r from-[#D4AF37] to-[#B8962E] text-[#121212] font-bold rounded-xl hover:shadow-xl hover:shadow-[#D4AF37]/20 hover:-translate-y-0.5 transition-all duration-200 disabled:opacity-70 disabled:cursor-not-allowed disabled:translate-y-0 text-sm tracking-widest uppercase focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
                    >
                      {isLoading ? (
                        <span className="flex items-center justify-center gap-2">
                          <motion.span
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                            className="w-4 h-4 border-2 border-[#121212]/30 border-t-[#121212] rounded-full inline-block"
                          />
                          Confirming...
                        </span>
                      ) : (
                        "Confirm Reservation"
                      )}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
