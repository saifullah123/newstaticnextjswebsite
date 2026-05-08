'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Heart, ShoppingBag } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ProductCardProps {
  id: string | number;
  name: string;
  category: string;
  image: string;
  isNew?: boolean;
  tags?: string[];
  viewLayout?: 'grid' | 'list';
}

export const ProductCard = ({ id, name, category, image, isNew, tags, viewLayout = 'grid' }: ProductCardProps) => {
  if (viewLayout === 'list') {
    return (
      <Link href={`/shop/product-details?id=${id}&name=${encodeURIComponent(name)}&image=${encodeURIComponent(image)}&category=${encodeURIComponent(category)}`}>
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="group flex flex-col md:flex-row gap-8 items-center bg-white/5 p-6 border border-white/5 hover:border-primary/20 transition-all"
        >
          <div className="relative w-full md:w-64 aspect-[3/4] overflow-hidden bg-stone-900 shrink-0">
            {isNew && (
              <span className="absolute top-4 left-4 z-10 bg-primary text-black text-[10px] font-bold px-3 py-1 uppercase tracking-widest glow-primary">
                New Arrival
              </span>
            )}
            {image.startsWith('http') ? (
              <img
                src={image}
                alt={name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
            ) : (
              <Image
                src={image}
                alt={name}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
            )}
          </div>

          <div className="flex-grow space-y-4 text-center md:text-left">
            <div>
              <p className="text-[10px] uppercase tracking-[0.3em] text-primary/60 font-medium">{category}</p>
              <h3 className="text-2xl font-serif tracking-wide group-hover:text-primary transition-colors duration-300">{name}</h3>
            </div>
            <p className="text-white/40 font-light text-sm line-clamp-2 max-w-xl">
              An artisan masterpiece crafted with the finest materials and traditional western techniques. 
              Reflecting the spirit of the frontier and the elegance of luxury couture.
            </p>
          </div>

          <div className="shrink-0 flex flex-col gap-4 w-full md:w-48">
             <div className="w-full py-4 bg-white text-black text-[10px] font-bold uppercase tracking-[0.2em] flex items-center justify-center gap-2 hover:bg-primary transition-all">
              <ShoppingBag size={14} />
              Request Information
            </div>
            <p className="text-[10px] uppercase tracking-widest text-white/40 text-center">Inquire for Price</p>
          </div>
        </motion.div>
      </Link>
    );
  }

  return (
    <Link href={`/shop/product-details?id=${id}&name=${encodeURIComponent(name)}&image=${encodeURIComponent(image)}&category=${encodeURIComponent(category)}`}>
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="group cursor-pointer"
      >
        <div className="relative aspect-[3/4] overflow-hidden bg-stone-900 mb-6">
          {isNew && (
            <span className="absolute top-4 left-4 z-10 bg-primary text-black text-[10px] font-bold px-3 py-1 uppercase tracking-widest glow-primary">
              New Arrival
            </span>
          )}
          
          <button className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/20 backdrop-blur-sm text-white hover:text-primary transition-colors opacity-0 group-hover:opacity-100 duration-300">
            <Heart size={18} strokeWidth={1.5} />
          </button>

          {image.startsWith('http') ? (
            <img
              src={image}
              alt={name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
          ) : (
            <Image
              src={image}
              alt={name}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
            />
          )}

          {/* Request Information Overlay */}
          <div className="absolute inset-x-0 bottom-0 p-4 md:p-6 translate-y-full group-hover:translate-y-0 md:group-hover:translate-y-0 transition-transform duration-500 ease-out bg-gradient-to-t from-black/80 to-transparent">
            <div className="w-full py-3 md:py-4 bg-white text-black text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] flex items-center justify-center gap-2 hover:bg-primary transition-all">
              <ShoppingBag size={14} className="md:w-4 md:h-4" />
              Request Information
            </div>
          </div>
          
          {/* Mobile Only Inquiry Badge */}
          <div className="absolute bottom-2 right-2 md:hidden">
             <div className="bg-black/60 backdrop-blur-md p-2 rounded-full border border-white/10">
                <ShoppingBag size={14} className="text-primary" />
             </div>
          </div>
        </div>

        <div className="text-center space-y-1">
          <p className="text-[10px] uppercase tracking-[0.3em] text-primary/60 font-medium">{category}</p>
          <h3 className="text-lg font-serif tracking-wide group-hover:text-primary transition-colors duration-300">{name}</h3>
          <p className="text-[10px] uppercase tracking-widest text-white/40 mt-2 hover:text-primary transition-colors">Inquire for Price</p>
        </div>
      </motion.div>
    </Link>
  );
};


