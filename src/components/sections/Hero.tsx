'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export const Hero = () => {
  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Background Image with Parallax Effect */}
      <motion.div 
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2, ease: "easeOut" }}
        className="absolute inset-0 z-0"
      >
        <Image
          src="/assets/hero-banner.png"
          alt="Net Gate Luxury Western Hero"
          fill
          priority
          className="object-cover object-center brightness-[0.6]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/80" />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          <span className="text-primary text-xs md:text-sm uppercase tracking-[0.6em] mb-4 block font-medium">
            Handcrafted Excellence since 1994
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-8xl font-serif text-white mb-8 leading-tight tracking-tight">
            The Spirit of the <br />
            <span className="italic text-gradient-primary">Modern Frontier</span>
          </h1>
          <p className="text-white/70 text-lg md:text-xl font-light mb-12 max-w-2xl mx-auto leading-relaxed">
            Discover a legacy of artisanal craftsmanship where rodeo heritage meets high-fashion luxury. 
            Tailored for those who lead the trail.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-10 py-5 bg-primary text-black text-xs uppercase tracking-[0.3em] font-bold transition-all duration-300 hover:bg-primary-light glow-primary"
            >
              Explore Collection
            </motion.button>
            <motion.button
              whileHover={{ x: 5 }}
              className="group flex items-center gap-3 text-white text-xs uppercase tracking-[0.3em] font-bold"
            >
              View Lookbook 
              <ArrowRight size={16} className="group-hover:text-primary transition-colors" />
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
      >
        <span className="text-[10px] uppercase tracking-[0.4em] text-white/40 rotate-180 [writing-mode:vertical-lr]">Scroll</span>
        <div className="w-px h-16 bg-gradient-to-b from-primary to-transparent" />
      </motion.div>

      {/* Side Decorative Text */}
      <div className="absolute left-10 top-1/2 -translate-y-1/2 hidden xl:block">
        <span className="text-[10px] uppercase tracking-[0.8em] text-white/20 -rotate-90 block whitespace-nowrap">
          Artisan Craftsmanship • Luxury Rodeo Couture
        </span>
      </div>
    </section>
  );
};


