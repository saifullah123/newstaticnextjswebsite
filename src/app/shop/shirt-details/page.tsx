'use client';

import React, { useState } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { motion } from 'framer-motion';
import { ShoppingBag, Heart, Share2, Ruler, ShieldCheck, Truck } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function ShirtDetailPage() {
  const [selectedSize, setSelectedSize] = useState('L');
  const [mainImage, setMainImage] = useState('https://images.unsplash.com/photo-1533630248455-873274be348e?q=80&w=1000&auto=format&fit=crop');

  const product = {
    name: "The Frontier Denim Shirt",
    description: "Our signature western shirt, reimagined for the luxury boutique. Crafted from premium 12oz Japanese selvedge denim, featuring hand-tooled silver pearl snaps and intricate tonal embroidery on the yoke. A timeless piece of frontier couture.",
    details: [
      "Premium Japanese Selvedge Denim",
      "Hand-tooled Sterling Silver Pearl Snaps",
      "Artisan Tonal Yoke Embroidery",
      "Classic Western Pointed Pocket Flaps",
      "Tailored 'Modern Frontier' Fit",
      "Reinforced Double-Stitched Seams"
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    images: [
      'https://images.unsplash.com/photo-1533630248455-873274be348e?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1598901861036-372337d19760?q=80&w=1000&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1551884831-bbf3cdc6469e?q=80&w=1000&auto=format&fit=crop'
    ]
  };

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      <div className="pt-32 pb-24 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Image Gallery */}
          <div className="space-y-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="relative aspect-[4/5] bg-stone-900 overflow-hidden group"
            >
              <Image 
                src={mainImage} 
                alt={product.name} 
                fill 
                className="object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute top-6 left-6">
                 <span className="bg-primary text-black text-[10px] font-bold px-3 py-1 uppercase tracking-widest">Heritage Collection</span>
              </div>
            </motion.div>
            
            <div className="grid grid-cols-3 gap-4">
              {product.images.map((img, i) => (
                <button 
                  key={i}
                  onClick={() => setMainImage(img)}
                  className={`relative aspect-square bg-stone-900 overflow-hidden border-2 transition-colors ${mainImage === img ? 'border-primary' : 'border-transparent'}`}
                >
                  <Image src={img} alt={`${product.name} ${i}`} fill className="object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="flex flex-col">
            <div className="mb-10">
              <span className="text-primary text-xs uppercase tracking-[0.4em] mb-4 block font-semibold">Western Apparel & Couture</span>
              <h1 className="text-4xl md:text-6xl font-serif mb-6 leading-tight">{product.name}</h1>
              <div className="h-px w-24 bg-primary/30 mb-8" />
              <p className="text-white/60 font-light leading-relaxed mb-10 text-lg">
                {product.description}
              </p>
            </div>

            {/* Size Selection */}
            <div className="mb-10">
              <div className="flex justify-between items-center mb-6">
                <h4 className="text-xs uppercase tracking-[0.3em] font-bold text-white/40">Select Size</h4>
                <button className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-primary hover:text-white transition-colors">
                  <Ruler size={14} /> Size Guide
                </button>
              </div>
              <div className="grid grid-cols-5 gap-3">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`py-4 border text-xs tracking-widest transition-all ${
                      selectedSize === size 
                        ? 'border-primary bg-primary text-black font-bold' 
                        : 'border-white/10 hover:border-white/40 text-white'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Link href="/contact" className="flex-grow py-5 bg-white text-black font-bold uppercase tracking-[0.3em] text-xs flex items-center justify-center gap-3 hover:bg-primary transition-colors duration-300">
                <ShoppingBag size={18} /> Inquire For Pricing
              </Link>
              <button className="px-6 py-5 border border-white/10 hover:border-white transition-colors">
                <Heart size={20} strokeWidth={1.5} />
              </button>
            </div>

            {/* Product Details List */}
            <div className="space-y-4 pt-10 border-t border-white/5">
               <h4 className="text-xs uppercase tracking-[0.3em] font-bold text-white/40 mb-6">Shirt Details</h4>
               <ul className="grid grid-cols-1 md:grid-cols-2 gap-y-4">
                 {product.details.map((detail, i) => (
                   <li key={i} className="flex items-start gap-3 text-sm font-light text-white/60">
                      <span className="w-1 h-1 bg-primary rounded-full mt-2" />
                      {detail}
                   </li>
                 ))}
               </ul>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}


