'use client';

import React, { useEffect, useState } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { motion } from 'framer-motion';

export default function LookbookClient() {
  const [images, setImages] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchImages() {
      try {
        const res = await fetch('/api/drive');
        const data = await res.json();
        if (data.success) {
          setImages(data.images);
        }
      } catch (error) {
        console.error('Failed to fetch lookbook images:', error);
      } finally {
        setLoading(false);
      }
    }
    fetchImages();
  }, []);

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />
      
      <section className="pt-40 pb-24 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <span className="text-primary text-xs uppercase tracking-[0.6em] mb-4 block font-semibold">Digital Archive</span>
          <h1 className="text-5xl md:text-8xl font-serif italic">The Lookbook</h1>
          <p className="text-white/40 mt-6 max-w-lg mx-auto font-light leading-relaxed">
            A curated visual journey through our latest artisan commissions, fetched directly from our design atelier.
          </p>
        </div>

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="w-12 h-12 border-2 border-primary border-t-transparent rounded-full animate-spin" />
          </div>
        ) : images.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {images.map((img, i) => (
              <motion.div
                key={img.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                className="group relative aspect-[3/4] overflow-hidden bg-stone-900 border border-white/5"
              >
                <img 
                  src={img.url} 
                  alt={img.name} 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                  <p className="text-[10px] uppercase tracking-widest text-primary font-bold">Ref: {img.name}</p>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-24 border border-dashed border-white/10">
            <p className="text-white/30 uppercase tracking-widest text-sm">No images found in your Drive folder.</p>
          </div>
        )}
      </section>

      <Footer />
    </main>
  );
}


