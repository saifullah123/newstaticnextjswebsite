'use client';

import React from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ProductCard } from '@/components/ui/ProductCard';
import Image from 'next/image';

const equestrianProducts = [
  { id: "E-001", name: "Turquoise Inlay Bridle", category: "Hardware", image: "/assets/tack.png", isNew: true },
  { id: "E-003", name: "Master Performance Saddle", category: "Saddles", image: "https://images.unsplash.com/photo-1551884831-bbf3cdc6469e?q=80&w=1000&auto=format&fit=crop" },
  { id: "S-002", name: "Artisan Stirrup Irons", category: "Hardware", image: "https://images.unsplash.com/photo-1614165939020-f71f06887dfa?q=80&w=1000&auto=format&fit=crop" },
  { id: "E-004", name: "Luxury Fleece Saddle Pad", category: "Saddle Pads", image: "https://images.unsplash.com/photo-1598901861036-372337d19760?q=80&w=1000&auto=format&fit=crop" },
];

export default function EquestrianClient() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <Image 
          src="/assets/tack.png" 
          alt="Equestrian Heritage" 
          fill 
          className="object-cover brightness-50"
        />
        <div className="relative z-10 text-center px-6">
          <span className="text-primary text-xs uppercase tracking-[0.6em] mb-6 block font-medium">Professional Equipment</span>
          <h1 className="text-5xl md:text-8xl font-serif text-white tracking-tight">Equestrian Heritage</h1>
        </div>
      </section>

      {/* Grid */}
      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
           <div className="max-w-xl">
              <h2 className="text-4xl font-serif mb-6 italic">Performance & Artistry</h2>
              <p className="text-white/60 font-light leading-relaxed">
                Our equestrian collection is engineered for the highest level of performance while 
                maintaining the uncompromising aesthetic of western luxury. Handcrafted for the 
                discerning rider.
              </p>
           </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {equestrianProducts.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}


