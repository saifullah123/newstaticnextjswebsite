import React from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

const posts = [
  {
    title: "The Art of Hand-Tooled Leather",
    excerpt: "Discover the centuries-old techniques our master artisans use to create intricate patterns on our flagship saddles.",
    image: "https://images.unsplash.com/photo-1598901861036-372337d19760?q=80&w=1000&auto=format&fit=crop",
    date: "May 15, 2026",
    category: "Craftsmanship"
  },
  {
    title: "Preparing for the Rodeo Season",
    excerpt: "A guide to selecting the right performance gear for the professional equestrian competitor.",
    image: "https://images.unsplash.com/photo-1551884831-bbf3cdc6469e?q=80&w=1000&auto=format&fit=crop",
    date: "May 02, 2026",
    category: "Equestrian"
  },
  {
    title: "Western Fashion in the Modern Wardrobe",
    excerpt: "How to integrate luxury western pieces into high-fashion urban styles for a unique signature look.",
    image: "https://images.unsplash.com/photo-1533630248455-873274be348e?q=80&w=1000&auto=format&fit=crop",
    date: "April 20, 2026",
    category: "Lifestyle"
  }
];

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      <section className="pt-40 pb-24 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <span className="text-primary text-xs uppercase tracking-[0.5em] block font-semibold mb-6">The Journal</span>
          <h1 className="text-5xl md:text-8xl font-serif tracking-tight">Frontier Stories</h1>
        </div>

        {/* Featured Post */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-32 items-center">
           <div className="relative aspect-[16/10] overflow-hidden group">
              <Image 
                src="https://images.unsplash.com/photo-1516934024742-b461fbc4760a?q=80&w=1500&auto=format&fit=crop" 
                alt="Featured Post" 
                fill 
                className="object-cover transition-transform duration-1000 group-hover:scale-105"
              />
           </div>
           <div className="space-y-8">
              <span className="text-primary text-xs uppercase tracking-[0.4em] font-bold">Featured Story</span>
              <h2 className="text-4xl md:text-6xl font-serif leading-tight italic">Legacy of the <br />Silver Buckle</h2>
              <p className="text-white/60 text-lg font-light leading-relaxed">
                We delve into the history of western jewelry and the symbolic power of the silver buckle 
                in rodeo culture. A journey through craftsmanship and character.
              </p>
              <Link href="/blog/legacy-of-silver" className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.3em] font-bold pb-2 border-b border-primary text-primary hover:text-white hover:border-white transition-all">
                Read Full Article <ArrowRight size={16} />
              </Link>
           </div>
        </div>

        {/* Post Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {posts.map((post, i) => (
            <article key={i} className="group">
              <div className="relative aspect-[4/3] overflow-hidden mb-8">
                <Image src={post.image} alt={post.title} fill className="object-cover transition-transform duration-1000 group-hover:scale-110" />
                <div className="absolute top-4 left-4">
                  <span className="bg-black/60 backdrop-blur-md text-white text-[10px] px-3 py-1 uppercase tracking-widest">{post.category}</span>
                </div>
              </div>
              <div className="space-y-4">
                <p className="text-[10px] text-white/30 uppercase tracking-[0.3em]">{post.date}</p>
                <h3 className="text-2xl font-serif tracking-wide group-hover:text-primary transition-colors duration-300 italic">{post.title}</h3>
                <p className="text-white/40 text-sm font-light leading-relaxed line-clamp-3">{post.excerpt}</p>
                <Link href="#" className="inline-flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold text-primary/60 group-hover:text-primary transition-colors pt-4">
                  Continue Reading <ArrowRight size={14} />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}


