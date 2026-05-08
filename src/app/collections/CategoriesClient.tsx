'use client';

import React from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';

import { products, categories as shopCategories } from '@/data/products';

const displayCategories = shopCategories
  .filter(cat => cat !== "All Collections")
  .map(catName => {
    const count = products.filter(p => p.category === catName).length;
    // Find a representative image for the category
    const categoryImage = products.find(p => p.category === catName)?.image || '/assets/boots.png';
    
    return {
      name: catName,
      count,
      image: categoryImage,
      href: `/shop?category=${encodeURIComponent(catName)}`
    };
  });


export default function CategoriesClient() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      <section className="pt-40 pb-24 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
           <div className="max-w-xl">
              <span className="text-primary text-xs uppercase tracking-[0.5em] block font-semibold mb-6">Collections</span>
              <h1 className="text-5xl md:text-7xl font-serif">The Departments</h1>
           </div>
           <p className="text-white/40 text-sm font-light tracking-widest uppercase max-w-xs md:text-right">
              Exploring the depth of western craftsmanship across every category of lifestyle.
           </p>
        </div>

        {/* Featured Banner */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative w-full h-[60vh] mb-24 overflow-hidden group"
        >
          <Image 
            src="https://images.unsplash.com/photo-1551884831-bbf3cdc6469e?q=80&w=1600&auto=format&fit=crop"
            alt="Master Craftsmanship"
            fill
            className="object-cover transition-transform duration-[2s] group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent flex flex-col justify-center p-12 md:p-24">
            <span className="text-primary text-xs uppercase tracking-[0.5em] mb-6 block font-bold">Signature Series</span>
            <h2 className="text-4xl md:text-6xl font-serif mb-8 max-w-2xl leading-tight">Artisan Saddlery & <br /><span className="italic text-primary/80">Heritage Tack</span></h2>
            <p className="text-white/60 font-light max-w-md mb-10 text-lg leading-relaxed">
              Every stitch tells a story of the frontier. Explore our professional-grade equestrian gear, handcrafted for the modern champion.
            </p>
            <Link href="/shop?category=Equestrian" className="w-fit px-12 py-5 bg-white text-black text-xs font-bold uppercase tracking-[0.3em] hover:bg-primary transition-colors">
              Explore The Collection
            </Link>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-32">
          {displayCategories.map((cat, i) => (
            <Link key={i} href={cat.href} className="group relative aspect-square overflow-hidden block">
              <Image 
                src={cat.image} 
                alt={cat.name} 
                fill 
                className="object-cover transition-transform duration-1000 group-hover:scale-105 brightness-75 group-hover:brightness-50"
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8">
                <span className="text-[10px] uppercase tracking-[0.4em] text-primary/60 mb-2 opacity-0 group-hover:opacity-100 transition-all transform translate-y-4 group-hover:translate-y-0 duration-500">
                  {cat.count} Products
                </span>
                <h3 className="text-3xl md:text-4xl font-serif text-white mb-6 group-hover:text-primary transition-colors duration-500">{cat.name}</h3>
                <div className="w-0 h-px bg-primary group-hover:w-24 transition-all duration-700" />
              </div>
            </Link>
          ))}
        </div>

        {/* Bespoke Process Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center mb-32">
           <div className="space-y-8">
              <span className="text-primary text-xs uppercase tracking-[0.4em] block font-semibold">The Artisan Path</span>
              <h2 className="text-4xl md:text-6xl font-serif">Bespoke <br /><span className="italic">Excellence</span></h2>
              <div className="h-px w-24 bg-primary/30" />
              <p className="text-white/60 font-light leading-relaxed text-lg">
                 For the most discerning clientele, we offer a private commission service. 
                 Work directly with our master leather-smiths to design a piece that is 
                 uniquely yours—from exotic hide selection to hand-engraved silver hardware.
              </p>
              <div className="grid grid-cols-2 gap-8 pt-8">
                 <div className="space-y-3">
                    <h4 className="text-primary text-[10px] uppercase tracking-widest font-bold">01. Selection</h4>
                    <p className="text-white/40 text-xs font-light tracking-wide leading-relaxed">Choose from the world's finest grade-A leathers and exotic hides.</p>
                 </div>
                 <div className="space-y-3">
                    <h4 className="text-primary text-[10px] uppercase tracking-widest font-bold">02. Measurement</h4>
                    <p className="text-white/40 text-xs font-light tracking-wide leading-relaxed">Precision tailoring ensures a fit that is both ergonomic and aesthetic.</p>
                 </div>
              </div>
              <button className="px-12 py-5 border border-primary text-primary text-xs uppercase tracking-[0.3em] font-bold hover:bg-primary hover:text-black transition-all">
                 Request Private Consultation
              </button>
           </div>
           <div className="relative aspect-[4/5] bg-stone-900 border border-white/5 p-4">
              <div className="absolute inset-0 m-4 border border-primary/20 pointer-events-none z-10" />
              <Image 
                src="https://images.unsplash.com/photo-1590736704728-f4730bb30770?q=80&w=1000&auto=format&fit=crop" 
                alt="Bespoke Craftsmanship" 
                fill 
                className="object-cover opacity-80"
              />
           </div>
        </div>

        {/* Heritage Banner */}
        <section className="py-24 border-y border-white/5 text-center">
           <span className="text-primary text-[10px] uppercase tracking-[0.5em] mb-8 block font-bold">Global Heritage • Artisan Precision</span>
           <h3 className="text-3xl md:text-5xl font-serif italic text-white/80 max-w-4xl mx-auto leading-tight">
              "We don't just create gear; we preserve the spirit of the American West through every stitch and buckle."
           </h3>
           <div className="mt-12 flex justify-center gap-12 text-[10px] uppercase tracking-[0.3em] text-white/30">
              <span className="flex items-center gap-2 font-bold"><div className="w-1 h-1 bg-primary rounded-full" /> 100% Genuine Hides</span>
              <span className="flex items-center gap-2 font-bold"><div className="w-1 h-1 bg-primary rounded-full" /> Sterling Silver Hardware</span>
              <span className="flex items-center gap-2 font-bold"><div className="w-1 h-1 bg-primary rounded-full" /> Hand-Tooled Precision</span>
           </div>
        </section>

      </section>

      <Footer />
    </main>
  );
}


