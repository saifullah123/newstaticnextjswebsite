"use client";

import React, { useState } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { useSearchParams } from 'next/navigation';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { useCart } from '@/context/CartContext';

export default function ContactClient() {
  const searchParams = useSearchParams();
  const productId = searchParams.get('id');
  const productName = searchParams.get('name');
  const productImage = searchParams.get('image');
  
  const { cart, clearCart } = useCart();

  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('submitting');

    const inquiryItems = productId 
      ? [{ id: productId, name: productName }] 
      : cart.map(item => ({ id: item.id, name: item.name, quantity: item.quantity }));

    try {
      const response = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          items: inquiryItems
        })
      });

      if (response.ok) {
        setFormStatus('success');
        setFormData({ name: '', email: '', message: '' });
        if (!productId) clearCart();
      } else {
        setFormStatus('error');
      }
    } catch (error) {
      setFormStatus('error');
    }
  };

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      <section className="pt-40 pb-24 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Contact Info */}
          <div className="space-y-12">
            <div>
              <span className="text-primary text-xs uppercase tracking-[0.5em] block font-semibold mb-6">Connect With Us</span>
              <h1 className="text-5xl md:text-7xl font-serif leading-tight">Artisan <br />Concierge</h1>
              <p className="text-white/40 font-light max-w-md mt-8 leading-relaxed">
                Whether you seek a bespoke commission or require assistance with our ready-to-wear 
                collections, our dedicated concierge team is at your service.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-primary">
                  <Mail size={20} strokeWidth={1.5} />
                  <span className="text-[10px] uppercase tracking-widest font-bold">Email Inquiries</span>
                </div>
                <p className="text-white/60 font-light">concierge@netgate.com</p>
              </div>
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-primary">
                  <Phone size={20} strokeWidth={1.5} />
                  <span className="text-[10px] uppercase tracking-widest font-bold">Private Atelier</span>
                </div>
                <p className="text-white/60 font-light">+1 (800) NET-GATE</p>
              </div>
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-primary">
                  <MapPin size={20} strokeWidth={1.5} />
                  <span className="text-[10px] uppercase tracking-widest font-bold">Flagship Boutique</span>
                </div>
                <p className="text-white/60 font-light">123 Stockyards Blvd,<br />Fort Worth, TX 76164</p>
              </div>
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-primary">
                  <Clock size={20} strokeWidth={1.5} />
                  <span className="text-[10px] uppercase tracking-widest font-bold">Atelier Hours</span>
                </div>
                <p className="text-white/60 font-light">Mon - Sat: 10am - 6pm<br />Sunday: By Appointment</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-stone-900/30 p-8 md:p-12 border border-white/5">
            <h3 className="text-3xl font-serif mb-8 italic">Inquiry Form</h3>
            
            {/* Cart Items Summary */}
            {productId ? (
              <div className="flex items-center gap-6 mb-10 p-4 bg-white/5 border border-white/10 rounded-sm">
                {productImage && (
                  <div className="relative w-16 h-16 bg-stone-900 overflow-hidden border border-white/10 shrink-0">
                    <Image src={productImage} alt={productName || ''} fill className="object-cover" />
                  </div>
                )}
                <div>
                  <span className="text-primary text-[10px] uppercase tracking-widest block mb-1">Direct Inquiry</span>
                  <p className="text-white text-sm font-serif italic leading-tight">
                    {productName} 
                  </p>
                  <span className="text-white/40 text-[10px] uppercase tracking-widest not-italic block mt-1">REF: {productId}</span>
                </div>
              </div>
            ) : cart.length > 0 && (
              <div className="mb-10 space-y-4">
                <span className="text-primary text-[10px] uppercase tracking-widest block mb-4">Items in Your Selection</span>
                <div className="space-y-3">
                  {cart.map(item => (
                    <div key={item.id} className="flex items-center gap-4 p-3 bg-white/5 border border-white/10 rounded-sm">
                       <div className="relative w-12 h-12 bg-stone-900 overflow-hidden shrink-0">
                        <Image src={item.image} alt={item.name} fill className="object-cover" />
                      </div>
                      <div className="flex-grow">
                        <p className="text-white text-xs font-serif italic">{item.name}</p>
                        <p className="text-white/40 text-[10px] uppercase tracking-widest">Qty: {item.quantity}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-white/40 ml-1">Full Name</label>
                <input 
                  required
                  type="text" 
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full bg-black/40 border border-white/10 p-4 text-white font-light focus:outline-none focus:border-primary transition-colors" 
                  placeholder="E.g. James Sterling"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-white/40 ml-1">Email Address</label>
                <input 
                  required
                  type="email" 
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full bg-black/40 border border-white/10 p-4 text-white font-light focus:outline-none focus:border-primary transition-colors" 
                  placeholder="james@example.com"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-white/40 ml-1">Your Message</label>
                <textarea 
                  required
                  rows={6}
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  className="w-full bg-black/40 border border-white/10 p-4 text-white font-light focus:outline-none focus:border-primary transition-colors resize-none" 
                  placeholder="Describe your inquiry or bespoke request..."
                />
              </div>
              
              <button 
                type="submit"
                disabled={formStatus === 'submitting'}
                className="w-full py-5 bg-primary text-black text-xs font-bold uppercase tracking-[0.4em] hover:bg-white transition-colors duration-500 disabled:opacity-50 flex items-center justify-center gap-3"
              >
                {formStatus === 'submitting' ? 'Sending...' : 'Send Inquiry'}
                <Send size={14} />
              </button>

              {formStatus === 'success' && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-3 text-green-400 text-xs uppercase tracking-widest mt-4">
                  <CheckCircle2 size={16} /> Inquiry Sent Successfully
                </motion.div>
              )}
              {formStatus === 'error' && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-3 text-red-400 text-xs uppercase tracking-widest mt-4">
                  <AlertCircle size={16} /> Failed to send. Please try again.
                </motion.div>
              )}
            </form>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}


