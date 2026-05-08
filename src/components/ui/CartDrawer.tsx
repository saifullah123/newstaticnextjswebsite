'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag, Plus, Minus, Trash2, ArrowRight } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import Image from 'next/image';
import Link from 'next/link';

export const CartDrawer = () => {
  const { cart, removeFromCart, updateQuantity, isCartOpen, setIsCartOpen, cartCount } = useCart();

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[100]"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-onyx border-l border-white/10 z-[101] flex flex-col"
          >
            {/* Header */}
            <div className="p-6 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <ShoppingBag size={20} className="text-primary" />
                <h2 className="text-xl font-serif tracking-widest uppercase">Your Selection</h2>
                <span className="bg-primary text-black text-[10px] font-bold px-2 py-0.5 rounded-full">
                  {cartCount}
                </span>
              </div>
              <button
                onClick={() => setIsCartOpen(false)}
                className="p-2 hover:text-primary transition-colors"
              >
                <X size={24} strokeWidth={1.5} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-grow overflow-y-auto p-6 space-y-8">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-6">
                  <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center">
                    <ShoppingBag size={32} className="text-white/20" />
                  </div>
                  <div className="space-y-2">
                    <p className="text-white/40 font-light italic">Your shopping bag is empty.</p>
                    <button
                      onClick={() => setIsCartOpen(false)}
                      className="text-primary text-[10px] uppercase tracking-[0.3em] font-bold"
                    >
                      Continue Exploring
                    </button>
                  </div>
                </div>
              ) : (
                cart.map((item) => (
                  <div key={item.id} className="flex gap-4 group">
                    <div className="relative w-24 aspect-[3/4] bg-stone-900 overflow-hidden shrink-0">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-grow flex flex-col justify-between py-1">
                      <div>
                        <p className="text-[10px] uppercase tracking-widest text-primary/60 mb-1">{item.category}</p>
                        <h3 className="text-sm font-serif tracking-wide">{item.name}</h3>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center border border-white/10 rounded-sm">
                          <button
                            onClick={() => updateQuantity(item.id, -1)}
                            className="p-1 hover:text-primary transition-colors"
                          >
                            <Minus size={14} />
                          </button>
                          <span className="text-xs w-8 text-center">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, 1)}
                            className="p-1 hover:text-primary transition-colors"
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-white/20 hover:text-red-500 transition-colors"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {cart.length > 0 && (
              <div className="p-6 border-t border-white/10 bg-white/5 space-y-6">
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-xs uppercase tracking-widest text-white/40">
                    <span>Inquiry Total</span>
                    <span>{cartCount} Items</span>
                  </div>
                  <p className="text-[10px] text-primary/60 italic leading-relaxed">
                    * Pricing is available upon concierge inquiry. Adding items to your selection allows for a consolidated request.
                  </p>
                </div>
                
                <Link 
                  href="/contact" 
                  onClick={() => setIsCartOpen(false)}
                  className="w-full py-5 bg-primary text-black text-xs uppercase tracking-[0.3em] font-bold flex items-center justify-center gap-3 hover:bg-primary-light transition-all glow-primary"
                >
                  Send Inquiry Request <ArrowRight size={16} />
                </Link>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
