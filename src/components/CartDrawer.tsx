"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiX, FiMinus, FiPlus, FiTrash2, FiShoppingBag } from "react-icons/fi";
import { useCartStore } from "@/lib/cartStore";

interface OrderSuccessModalProps {
  onClose: () => void;
}

function OrderSuccessModal({ onClose }: OrderSuccessModalProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-[#121212]/80 backdrop-blur-md"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        transition={{ type: "spring", damping: 20 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-[#1a1a1a] border border-[#D4AF37]/20 rounded-3xl p-10 max-w-md w-full text-center shadow-2xl"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring", damping: 15 }}
          className="w-20 h-20 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/30 flex items-center justify-center mx-auto mb-6"
        >
          <span className="text-4xl">🎉</span>
        </motion.div>
        <h3
          className="text-3xl font-bold text-[#F8F5F0] mb-3"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Order Confirmed!
        </h3>
        <p className="text-[#F8F5F0]/60 mb-2 leading-relaxed">
          Thank you for your order. Our kitchen is already preparing your
          exquisite selection.
        </p>
        <p className="text-[#D4AF37] text-sm font-semibold mb-8">
          Estimated delivery: 35–45 minutes
        </p>
        <div className="bg-[#252525] rounded-2xl p-4 mb-8 text-left">
          <p className="text-[#F8F5F0]/50 text-xs tracking-widest uppercase mb-1">Order Reference</p>
          <p className="text-[#D4AF37] font-mono font-bold text-lg">
            FC-{Math.random().toString(36).substring(2, 8).toUpperCase()}
          </p>
        </div>
        <button
          onClick={onClose}
          className="w-full py-3.5 bg-gradient-to-r from-[#D4AF37] to-[#B8962E] text-[#121212] font-bold rounded-full hover:shadow-lg hover:shadow-[#D4AF37]/20 transition-all duration-200"
        >
          Continue Exploring
        </button>
      </motion.div>
    </motion.div>
  );
}

export default function CartDrawer() {
  const {
    items,
    isOpen,
    closeCart,
    removeItem,
    updateQuantity,
    clearCart,
    getSubtotal,
    getTax,
    getTotal,
  } = useCartStore();
  const [showSuccess, setShowSuccess] = useState(false);

  const handleCheckout = () => {
    clearCart();
    setShowSuccess(true);
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] bg-[#121212]/70 backdrop-blur-sm"
              onClick={closeCart}
              aria-hidden="true"
            />

            {/* Drawer */}
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 200 }}
              className="fixed right-0 top-0 bottom-0 z-[110] w-full sm:w-[420px] bg-[#0d0d0d] border-l border-[#D4AF37]/10 flex flex-col shadow-2xl"
              role="dialog"
              aria-label="Shopping cart"
              aria-modal="true"
            >
              {/* Header */}
              <div className="flex items-center justify-between px-6 py-5 border-b border-[#D4AF37]/10">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#D4AF37]/10 flex items-center justify-center">
                    <FiShoppingBag className="text-[#D4AF37]" size={15} />
                  </div>
                  <div>
                    <h2
                      className="text-[#F8F5F0] font-bold text-lg"
                      style={{ fontFamily: "'Playfair Display', serif" }}
                    >
                      Your Order
                    </h2>
                    <p className="text-[#F8F5F0]/40 text-xs">
                      {items.length} {items.length === 1 ? "item" : "items"} selected
                    </p>
                  </div>
                </div>
                <button
                  onClick={closeCart}
                  aria-label="Close cart"
                  className="p-2 rounded-full text-[#F8F5F0]/40 hover:text-[#D4AF37] hover:bg-[#D4AF37]/10 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
                >
                  <FiX size={20} />
                </button>
              </div>

              {/* Items */}
              <div className="flex-1 overflow-y-auto px-6 py-4">
                <AnimatePresence>
                  {items.length === 0 ? (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex flex-col items-center justify-center h-full gap-4 py-20"
                    >
                      <div className="w-20 h-20 rounded-full bg-[#1a1a1a] border border-[#D4AF37]/10 flex items-center justify-center">
                        <FiShoppingBag size={32} className="text-[#F8F5F0]/20" />
                      </div>
                      <div className="text-center">
                        <p className="text-[#F8F5F0]/60 font-medium mb-1">Your cart is empty</p>
                        <p className="text-[#F8F5F0]/30 text-sm">
                          Add some delicious items from our menu
                        </p>
                      </div>
                      <button
                        onClick={closeCart}
                        className="px-6 py-2.5 border border-[#D4AF37]/30 text-[#D4AF37] text-sm rounded-full hover:bg-[#D4AF37]/10 transition-all duration-200"
                      >
                        Browse Menu
                      </button>
                    </motion.div>
                  ) : (
                    <div className="space-y-4">
                      {items.map((item) => (
                        <motion.div
                          key={item.id}
                          layout
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -20, height: 0 }}
                          className="flex gap-3 p-3 bg-[#1a1a1a] rounded-2xl border border-[#F8F5F0]/5"
                        >
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-16 h-16 rounded-xl object-cover flex-shrink-0"
                          />
                          <div className="flex-1 min-w-0">
                            <h4 className="text-[#F8F5F0] text-sm font-semibold leading-tight mb-1 truncate">
                              {item.name}
                            </h4>
                            <p className="text-[#D4AF37] text-sm font-bold">
                              ${(item.price * item.quantity).toFixed(2)}
                            </p>
                            <div className="flex items-center gap-2 mt-2">
                              <div className="flex items-center gap-1.5 bg-[#252525] rounded-full px-1 py-0.5">
                                <button
                                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                  aria-label="Decrease quantity"
                                  className="w-6 h-6 rounded-full flex items-center justify-center text-[#F8F5F0]/50 hover:text-[#D4AF37] transition-colors focus:outline-none"
                                >
                                  <FiMinus size={11} />
                                </button>
                                <span className="text-[#F8F5F0] text-xs font-semibold w-4 text-center">
                                  {item.quantity}
                                </span>
                                <button
                                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                  aria-label="Increase quantity"
                                  className="w-6 h-6 rounded-full flex items-center justify-center text-[#F8F5F0]/50 hover:text-[#D4AF37] transition-colors focus:outline-none"
                                >
                                  <FiPlus size={11} />
                                </button>
                              </div>
                              <button
                                onClick={() => removeItem(item.id)}
                                aria-label={`Remove ${item.name}`}
                                className="ml-auto p-1.5 rounded-full text-[#F8F5F0]/30 hover:text-red-400 hover:bg-red-400/10 transition-all duration-200 focus:outline-none"
                              >
                                <FiTrash2 size={13} />
                              </button>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  )}
                </AnimatePresence>
              </div>

              {/* Footer */}
              {items.length > 0 && (
                <div className="px-6 py-5 border-t border-[#D4AF37]/10 space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm text-[#F8F5F0]/60">
                      <span>Subtotal</span>
                      <span>${getSubtotal().toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-sm text-[#F8F5F0]/60">
                      <span>Tax (8%)</span>
                      <span>${getTax().toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between font-bold text-[#F8F5F0] pt-2 border-t border-[#F8F5F0]/10">
                      <span>Total</span>
                      <span className="text-[#D4AF37]">${getTotal().toFixed(2)}</span>
                    </div>
                  </div>
                  <button
                    onClick={handleCheckout}
                    className="w-full py-4 bg-gradient-to-r from-[#D4AF37] to-[#B8962E] text-[#121212] font-bold rounded-full hover:shadow-xl hover:shadow-[#D4AF37]/20 hover:-translate-y-0.5 transition-all duration-200 tracking-wide text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
                  >
                    Checkout — ${getTotal().toFixed(2)}
                  </button>
                  <button
                    onClick={clearCart}
                    className="w-full py-2 text-[#F8F5F0]/30 text-xs hover:text-red-400 transition-colors text-center focus:outline-none"
                  >
                    Clear Cart
                  </button>
                </div>
              )}
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Order Success Modal */}
      <AnimatePresence>
        {showSuccess && (
          <OrderSuccessModal onClose={() => setShowSuccess(false)} />
        )}
      </AnimatePresence>
    </>
  );
}
