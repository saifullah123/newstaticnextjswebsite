import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Hero } from '@/components/sections/Hero';
import { FeaturedCollections } from '@/components/sections/FeaturedCollections';
import { ProductCard } from '@/components/ui/ProductCard';
import Link from 'next/link';

import { products } from '@/data/products';

const featuredProducts = products.filter(p => ["W-201", "A-001", "A-002", "E-001"].includes(p.id));


export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <Hero />

      {/* Collections Section */}
      <FeaturedCollections />

      {/* Featured Products Grid */}
      <section className="py-24 px-6 md:px-12 bg-stone-900/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-primary text-xs uppercase tracking-[0.4em] mb-4 block font-semibold">Curated Selections</span>
            <h2 className="text-4xl md:text-5xl font-serif">Featured Arrivals</h2>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {featuredProducts.map((product) => (
              <ProductCard key={product.name} {...product} />
            ))}
          </div>
        </div>
      </section>

      {/* Brand Story Section */}
      <section className="py-32 px-6 md:px-12 bg-black overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 blur-[100px] pointer-events-none" />
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="relative aspect-square md:aspect-[4/5] lg:aspect-square overflow-hidden border border-white/10 p-4 bg-stone-900">
             <div className="absolute inset-0 m-4 border border-primary/30 pointer-events-none z-10" />
             <img 
               src="https://images.unsplash.com/photo-1551884831-bbf3cdc6469e?q=80&w=1000&auto=format&fit=crop" 
               alt="Brand Story" 
               className="w-full h-full object-cover opacity-80"
             />
          </div>
          <div className="space-y-8">
            <span className="text-primary text-xs uppercase tracking-[0.4em] block font-semibold">Our Heritage</span>
            <h2 className="text-4xl md:text-6xl font-serif leading-tight">Crafted for the <br /><span className="italic">Frontier Spirit</span></h2>
            <p className="text-white/60 font-light leading-relaxed text-lg">
              Net Gate was born from a deep respect for the artisan traditions of the American West. 
              Our journey began in a small workshop in Texas, where we set out to blend the rugged 
              durability of rodeo gear with the refined aesthetics of luxury fashion.
            </p>
            <p className="text-white/60 font-light leading-relaxed text-lg">
              Every piece we create tells a story of heritage, precision, and passion. We work 
              exclusively with master leather-smiths and silver artisans to ensure that every 
              stitch and every detail meets the highest standards of luxury.
            </p>
            <button className="px-12 py-5 border border-primary text-primary text-xs uppercase tracking-[0.3em] font-bold hover:bg-primary hover:text-black transition-all duration-500">
              Discover Our Story
            </button>
          </div>
        </div>
      </section>

      {/* Category Grid Section */}
      <section className="py-24 px-6 md:px-12 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2 relative aspect-[16/9] group overflow-hidden">
               <img src="https://images.unsplash.com/photo-1598901861036-372337d19760?q=80&w=1000&auto=format&fit=crop" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" alt="Apparel" />
               <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center p-8">
                  <h3 className="text-3xl md:text-5xl font-serif mb-4">Western Apparel</h3>
                  <Link href="/shop" className="text-xs uppercase tracking-[0.4em] border-b border-white/40 pb-2 group-hover:text-primary group-hover:border-primary transition-all">Shop Now</Link>
               </div>
            </div>
            <div className="relative aspect-square md:aspect-auto group overflow-hidden">
               <img src="https://images.unsplash.com/photo-1516934024742-b461fbc4760a?q=80&w=1000&auto=format&fit=crop" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" alt="Jewelry" />
               <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center p-8">
                  <h3 className="text-3xl font-serif mb-4">Artisan Jewelry</h3>
                  <Link href="/shop" className="text-xs uppercase tracking-[0.4em] border-b border-white/40 pb-2 group-hover:text-primary group-hover:border-primary transition-all">Shop Now</Link>
               </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}


