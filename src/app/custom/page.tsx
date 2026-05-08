'use client';

import React from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { motion } from 'framer-motion';
import { Send, Crown, PenTool, Gem } from 'lucide-react';

export default function CustomOrdersPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      <section className="pt-40 pb-24 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div className="space-y-12">
            <div className="space-y-6">
              <span className="text-primary text-xs uppercase tracking-[0.5em] block font-semibold">The Atelier</span>
              <h1 className="text-5xl md:text-7xl font-serif leading-tight">Bespoke <br /><span className="italic text-gradient-primary">Masterpieces</span></h1>
              <p className="text-white/60 text-lg font-light leading-relaxed max-w-xl">
                At Net Gate, we believe that true luxury is personal. Our master artisans are 
                available for limited custom commissions, allowing you to create a one-of-a-kind 
                piece that reflects your unique style and heritage.
              </p>
            </div>

            <div className="space-y-10">
              <div className="flex gap-6 items-start">
                <div className="p-4 bg-stone-900 border border-primary/20 rounded-full">
                  <PenTool size={24} className="text-primary" />
                </div>
                <div>
                  <h4 className="text-lg font-serif mb-2 italic">Design Consultation</h4>
                  <p className="text-sm text-white/40 leading-relaxed">Work directly with our lead designer to conceptualize your vision, from leather choice to engraving patterns.</p>
                </div>
              </div>
              <div className="flex gap-6 items-start">
                <div className="p-4 bg-stone-900 border border-primary/20 rounded-full">
                  <Gem size={24} className="text-primary" />
                </div>
                <div>
                  <h4 className="text-lg font-serif mb-2 italic">Premium Material Selection</h4>
                  <p className="text-sm text-white/40 leading-relaxed">Access our private reserve of rare leathers, exotic hides, and precious gemstones for inlay work.</p>
                </div>
              </div>
              <div className="flex gap-6 items-start">
                <div className="p-4 bg-stone-900 border border-primary/20 rounded-full">
                  <Crown size={24} className="text-primary" />
                </div>
                <div>
                  <h4 className="text-lg font-serif mb-2 italic">Lifetime Stewardship</h4>
                  <p className="text-sm text-white/40 leading-relaxed">Every bespoke piece comes with a lifetime care program, ensuring your investment remains pristine for generations.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-stone-900/50 p-8 md:p-12 border border-white/5 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 blur-[80px] -mr-32 -mt-32" />
            
            <h3 className="text-2xl font-serif mb-8 text-center italic">Start Your Commission</h3>
            
            <form className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-white/40 ml-1">Full Name</label>
                  <input type="text" className="w-full bg-transparent border-b border-white/10 py-3 focus:outline-none focus:border-primary transition-colors font-light" placeholder="E.G. ALEXANDER STERLING" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-white/40 ml-1">Email Address</label>
                  <input type="email" className="w-full bg-transparent border-b border-white/10 py-3 focus:outline-none focus:border-primary transition-colors font-light" placeholder="ALEXANDER@EXAMPLE.COM" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-white/40 ml-1">Service Interest</label>
                <select className="w-full bg-transparent border-b border-white/10 py-3 focus:outline-none focus:border-primary transition-colors font-light appearance-none text-white/40">
                  <option className="bg-black">Custom Footwear</option>
                  <option className="bg-black">Artisan Saddle & Tack</option>
                  <option className="bg-black">Bespoke Apparel</option>
                  <option className="bg-black">Hardware & Silverware</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-white/40 ml-1">The Vision</label>
                <textarea rows={4} className="w-full bg-transparent border-b border-white/10 py-3 focus:outline-none focus:border-primary transition-colors font-light resize-none" placeholder="DESCRIBE YOUR IDEAL PIECE..." />
              </div>

              <button className="w-full py-6 bg-primary text-black font-bold uppercase tracking-[0.3em] text-xs flex items-center justify-center gap-3 hover:bg-primary-light transition-all">
                Submit Inquiry <Send size={16} />
              </button>
              
              <p className="text-[10px] text-center text-white/20 uppercase tracking-[0.2em] pt-4">
                Inquiries are typically reviewed within 48 business hours.
              </p>
            </form>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}


