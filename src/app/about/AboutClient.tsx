'use client';

import React from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { motion } from 'framer-motion';
import Image from 'next/image';

export default function AboutClient() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden pt-20">
        <Image 
          src="https://images.unsplash.com/photo-1551884831-bbf3cdc6469e?q=80&w=2000&auto=format&fit=crop" 
          alt="Luxury Western Heritage" 
          fill 
          className="object-cover brightness-50"
        />
        <div className="relative z-10 text-center px-6">
          <span className="text-primary text-xs uppercase tracking-[0.6em] mb-6 block font-medium">The Artisan Journey</span>
          <h1 className="text-5xl md:text-8xl font-serif text-white tracking-tight">Our Heritage</h1>
        </div>
      </section>

      <section className="py-32 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div className="space-y-10">
            <h2 className="text-4xl md:text-6xl font-serif leading-tight italic">Forged in the <br />Heart of the West</h2>
            <div className="h-px w-24 bg-primary/40" />
            <div className="space-y-6 text-white/60 font-light leading-relaxed text-lg">
              <p>
                Net Gate was founded on a simple yet profound realization: that the rugged 
                durability required by the American West and the uncompromising elegance of 
                high fashion are not mutually exclusive.
              </p>
              <p>
                Our story began in Fort Worth, Texas, where a small collective of master 
                leather-smiths and silver artisans sought to preserve the dying traditions 
                of western craftsmanship.
              </p>
              <p>
                Today, Net Gate is a global symbol of frontier luxury. Every piece that 
                leaves our atelier is a testament to our commitment to precision, 
                heritage, and the timeless spirit of the west.
              </p>
            </div>
          </div>
          <div className="relative aspect-square border border-white/10 p-4 bg-stone-900">
             <div className="absolute inset-0 m-4 border border-primary/30 pointer-events-none z-10" />
             <Image 
               src="https://images.unsplash.com/photo-1590736704728-f4730bb30770?q=80&w=1000&auto=format&fit=crop" 
               alt="Crafting Process" 
               fill 
               className="object-cover p-4 opacity-80"
             />
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}


