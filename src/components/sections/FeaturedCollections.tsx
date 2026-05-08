'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const collections = [
  {
    title: 'Artisan Footwear',
    subtitle: 'Hand-stitched leather boots with silver detailing',
    image: '/assets/boots.png',
    href: '/shop?search=Footwear',
    color: 'from-black/80 via-black/20 to-transparent'
  },
  {
    title: 'Equestrian Heritage',
    subtitle: 'Professional grade tack and artisan saddles',
    image: '/assets/tack.png',
    href: '/shop?search=Equestrian',
    color: 'from-black/80 via-black/20 to-transparent'
  }
];

export const FeaturedCollections = () => {
  return (
    <section className="py-24 px-6 md:px-12 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div className="max-w-2xl">
            <span className="text-primary text-xs uppercase tracking-[0.4em] mb-4 block font-semibold">The Curator's Choice</span>
            <h2 className="text-4xl md:text-6xl font-serif leading-tight">Handcrafted <br /><span className="italic">Excellence</span></h2>
          </div>
          <Link href="/shop" className="group flex items-center gap-3 text-xs uppercase tracking-[0.3em] font-bold pb-2 border-b border-white/10 hover:border-primary transition-all">
            View All Collections <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {collections.map((collection, index) => (
            <motion.div
              key={collection.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              viewport={{ once: true }}
              className="relative group cursor-pointer aspect-[16/10] overflow-hidden"
            >
              <Image
                src={collection.image}
                alt={collection.title}
                fill
                className="object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              <div className={`absolute inset-0 bg-gradient-to-t ${collection.color} p-8 md:p-12 flex flex-col justify-end`}>
                <h3 className="text-3xl md:text-4xl font-serif mb-2">{collection.title}</h3>
                <p className="text-white/60 text-sm mb-6 font-light max-w-xs">{collection.subtitle}</p>
                <Link href={collection.href}>
                  <motion.div 
                    whileHover={{ x: 10 }}
                    className="flex items-center gap-3 text-[10px] uppercase tracking-[0.3em] font-bold text-primary"
                  >
                    Shop Collection <ArrowRight size={14} />
                  </motion.div>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};


