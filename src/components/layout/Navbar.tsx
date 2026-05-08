'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Search, Menu, X, Heart } from 'lucide-react';
import { cn } from '@/lib/utils';

const navLinks = [
  { name: 'Shop', href: '/shop' },
  { name: 'Collections', href: '/collections' },
  { name: 'Equestrian', href: '/equestrian' },
  { name: 'Custom Orders', href: '/custom' },
  { name: 'Our Story', href: '/about' },
];

import { useRouter } from 'next/navigation';

export const Navbar = () => {
  const router = useRouter();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearchSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
      setIsSearchOpen(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearchSubmit();
    }
  };

  return (
    <>
      <nav
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out px-6 py-4 md:px-12',
          isScrolled || isSearchOpen ? 'luxury-blur py-3' : 'bg-transparent py-6'
        )}
      >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-foreground hover:text-primary transition-colors"
          onClick={() => setIsMobileMenuOpen(true)}
          aria-label="Open Mobile Menu"
        >
          <Menu size={24} />
        </button>

        {/* Desktop Links - Left */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.slice(0, 3).map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm uppercase tracking-widest hover:text-primary transition-colors duration-300 font-medium"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Logo */}
        <Link href="/" className="flex flex-col items-center group">
          <span className="text-3xl md:text-4xl font-serif tracking-[0.2em] text-foreground group-hover:text-primary transition-colors duration-500 uppercase group-hover:drop-shadow-[0_0_10px_rgba(0,245,255,0.5)]">
            Net Gate
          </span>
          <span className="text-[10px] uppercase tracking-[0.4em] text-primary/80 mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
            Luxury Western
          </span>
        </Link>

        {/* Desktop Links - Right / Icons */}
        <div className="flex items-center space-x-6 md:space-x-8">
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.slice(3).map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-sm uppercase tracking-widest hover:text-primary transition-colors duration-300 font-medium"
              >
                {link.name}
              </Link>
            ))}
          </div>
          
          <div className="flex items-center space-x-4 md:space-x-6">
            <button 
              className={cn("transition-colors duration-300", isSearchOpen ? "text-primary" : "hover:text-primary")} 
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              aria-label="Search Collection"
            >
              <Search size={20} strokeWidth={1.5} />
            </button>
            <button className="hover:text-primary transition-colors duration-300 hidden sm:block" aria-label="View Wishlist">
              <Heart size={20} strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </div>

      {/* Search Overlay */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="absolute top-full left-0 right-0 bg-onyx/95 backdrop-blur-2xl border-b border-white/10 overflow-hidden"
          >
            <div className="max-w-7xl mx-auto px-6 md:px-12 py-12">
              <form onSubmit={handleSearchSubmit} className="relative">
                <input
                  autoFocus
                  type="text"
                  value={searchQuery}
                  onKeyDown={handleKeyDown}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="SEARCH THE COLLECTION..."
                  className="w-full bg-transparent border-b border-white/20 pb-4 text-2xl md:text-4xl font-serif italic tracking-wide focus:outline-none focus:border-primary transition-colors pr-12"
                />
                <div className="absolute right-0 top-0 flex items-center gap-4">
                  <button 
                    type="submit"
                    className="p-2 text-primary hover:text-white transition-colors"
                  >
                    <Search size={28} strokeWidth={1.5} />
                  </button>
                  <button 
                    type="button"
                    onClick={() => {
                      setIsSearchOpen(false);
                      setSearchQuery('');
                      router.push('/shop');
                    }}
                    className="p-2 text-white/40 hover:text-white transition-colors"
                  >
                    <X size={32} strokeWidth={1} />
                  </button>
                </div>
              </form>
              
              <div className="mt-8 flex flex-wrap gap-4">
                <span className="text-[10px] uppercase tracking-widest text-white/30 mr-4 self-center">Trending:</span>
                {['Artisan Saddles', 'Show Couture', 'Cowboy Boots', 'Silver Spurs'].map(tag => (
                  <button 
                    key={tag}
                    onClick={() => {
                      setSearchQuery(tag);
                      router.push(`/shop?search=${encodeURIComponent(tag)}`);
                      setIsSearchOpen(false);
                    }}
                    className="px-4 py-2 bg-white/5 border border-white/10 text-[10px] uppercase tracking-widest hover:border-primary hover:text-primary transition-all"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[60] bg-black flex flex-col p-8"
          >
            <div className="flex justify-between items-center mb-12">
              <span className="text-2xl font-serif tracking-widest uppercase">Net Gate</span>
              <button onClick={() => setIsMobileMenuOpen(false)}>
                <X size={32} strokeWidth={1} />
              </button>
            </div>
            
            <div className="flex flex-col space-y-8">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-3xl font-serif hover:text-primary transition-colors"
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
            </div>

            <div className="mt-auto pt-12 border-t border-white/10 flex flex-col space-y-4">
              <Link href="/account" className="uppercase tracking-widest text-sm">Account</Link>
              <Link href="/wishlist" className="uppercase tracking-widest text-sm">Wishlist</Link>
              <div className="flex space-x-6 pt-4">
                <span className="text-xs text-white/50">IG</span>
                <span className="text-xs text-white/50">FB</span>
                <span className="text-xs text-white/50">PI</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  </>
);
}


