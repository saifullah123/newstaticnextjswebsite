'use client';

import React, { useState } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { ProductCard } from '@/components/ui/ProductCard';
import { Filter, ChevronDown, LayoutGrid, List } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { useSearchParams } from 'next/navigation';

import { products, categories } from '@/data/products';


export default function ShopClient() {
  const searchParams = useSearchParams();
  const searchQuery = searchParams.get('search');
  const initialCategory = searchParams.get('category') || "All Collections";
  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [viewLayout, setViewLayout] = useState<'grid' | 'list'>('grid');

  const filteredProducts = products.filter(p => {
    const matchesCategory = activeCategory === "All Collections" || p.category.toLowerCase() === activeCategory.toLowerCase();
    const matchesSearch = !searchQuery || 
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.tags?.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    
    return matchesCategory && matchesSearch;
  });

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      {/* Shop Header */}
      <section className="pt-40 pb-20 px-6 md:px-12 bg-stone-900/20">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="space-y-4">
              <span className="text-primary text-xs uppercase tracking-[0.5em] block font-semibold">Net Gate Boutique</span>
              <h1 className="text-5xl md:text-7xl font-serif">
                {searchQuery ? 'Search Results' : 'The Collection'}
              </h1>
              {searchQuery && (
                <p className="text-white/60 font-light italic tracking-wide">
                  Showing results for "<span className="text-primary">{searchQuery}</span>"
                </p>
              )}
              {!searchQuery && (
                <p className="text-white/40 font-light max-w-md italic tracking-wide">
                  Handcrafted precision, Western heritage. Pricing available upon inquiry for our discerning clientele.
                </p>
              )}
            </div>
            
            {/* Category Filter */}
            <div className="flex flex-wrap gap-4 border-b border-white/5 pb-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`text-[10px] uppercase tracking-[0.3em] pb-2 transition-all duration-300 relative ${
                    activeCategory === cat ? 'text-primary' : 'text-white/40 hover:text-white'
                  }`}
                >
                  {cat}
                  {activeCategory === cat && (
                    <motion.div layoutId="activeCategory" className="absolute bottom-0 left-0 right-0 h-px bg-primary" />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Toolbar */}
      <div className="sticky top-20 z-30 bg-background/80 backdrop-blur-xl border-y border-white/5 px-6 md:px-12 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <button 
            onClick={() => setIsFilterOpen(!isFilterOpen)}
            className={`flex items-center gap-3 text-[10px] uppercase tracking-[0.3em] font-bold transition-colors ${
              isFilterOpen ? 'text-primary' : 'text-white/60 hover:text-primary'
            }`}
          >
            <Filter size={16} /> Filters
          </button>
          
          <div className="flex items-center gap-6">
            <span className="text-[10px] uppercase tracking-[0.2em] text-white/30 hidden sm:block">
              Showing {filteredProducts.length} Artisan Pieces
            </span>
            <div className="flex items-center gap-4 border-l border-white/10 pl-6">
              <LayoutGrid 
                size={18} 
                onClick={() => setViewLayout('grid')}
                className={`cursor-pointer transition-colors ${viewLayout === 'grid' ? 'text-primary' : 'text-white/20 hover:text-white'}`} 
              />
              <List 
                size={18} 
                onClick={() => setViewLayout('list')}
                className={`cursor-pointer transition-colors ${viewLayout === 'list' ? 'text-primary' : 'text-white/20 hover:text-white'}`} 
              />
            </div>
          </div>
        </div>
      </div>

      {/* Filter Panel */}
      <AnimatePresence>
        {isFilterOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="bg-stone-900/50 border-b border-white/5 overflow-hidden"
          >
            <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 grid grid-cols-1 md:grid-cols-4 gap-12">
              <div className="space-y-4">
                <h4 className="text-[10px] uppercase tracking-widest text-primary font-bold">Sort By</h4>
                <div className="flex flex-col gap-3">
                  {['Newest Arrivals', 'Price: High to Low', 'Price: Low to High', 'Name: A-Z'].map(opt => (
                    <button key={opt} className="text-xs text-white/40 hover:text-white text-left transition-colors font-light uppercase tracking-widest">{opt}</button>
                  ))}
                </div>
              </div>
              <div className="space-y-4">
                <h4 className="text-[10px] uppercase tracking-widest text-primary font-bold">Availability</h4>
                <div className="flex flex-col gap-3">
                  <label className="flex items-center gap-3 text-xs text-white/40 hover:text-white cursor-pointer uppercase tracking-widest font-light">
                    <input type="checkbox" className="accent-primary" /> In Stock
                  </label>
                  <label className="flex items-center gap-3 text-xs text-white/40 hover:text-white cursor-pointer uppercase tracking-widest font-light">
                    <input type="checkbox" className="accent-primary" /> Made to Order
                  </label>
                </div>
              </div>
              <div className="space-y-4">
                <h4 className="text-[10px] uppercase tracking-widest text-primary font-bold">Material</h4>
                <div className="flex flex-col gap-3">
                  {['Full Grain Leather', 'Sterling Silver', 'Exotic Skins', 'Artisan Silk'].map(opt => (
                    <label key={opt} className="flex items-center gap-3 text-xs text-white/40 hover:text-white cursor-pointer uppercase tracking-widest font-light">
                      <input type="checkbox" className="accent-primary" /> {opt}
                    </label>
                  ))}
                </div>
              </div>
              <div className="flex items-end">
                <button 
                  onClick={() => setIsFilterOpen(false)}
                  className="w-full py-4 border border-primary/20 text-primary text-[10px] uppercase tracking-[0.3em] font-bold hover:bg-primary hover:text-black transition-all"
                >
                  Apply Filters
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Product Grid */}
      <section className="py-20 px-6 md:px-12 max-w-7xl mx-auto">
        {filteredProducts.length > 0 ? (
          <div className={cn(
            "grid gap-x-8 gap-y-16 transition-all duration-500",
            viewLayout === 'grid' 
              ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4" 
              : "grid-cols-1"
          )}>
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} {...product} viewLayout={viewLayout} />
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="py-20 text-center space-y-8"
          >
            <div className="space-y-4">
              <h2 className="text-3xl font-serif italic text-white/60">No artisan pieces found</h2>
              <p className="text-white/40 font-light max-w-md mx-auto">
                Your search for "<span className="text-primary">{searchQuery}</span>" did not match any items in our current collection.
              </p>
            </div>
            <button 
              onClick={() => {
                setActiveCategory("All Collections");
                window.location.href = '/shop';
              }}
              className="px-8 py-4 border border-primary text-primary text-[10px] uppercase tracking-[0.3em] font-bold hover:bg-primary hover:text-black transition-all"
            >
              Clear Search & View All
            </button>
          </motion.div>
        )}
      </section>

      <Footer />
    </main>
  );
}


