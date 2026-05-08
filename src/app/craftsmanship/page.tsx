import React from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import Image from 'next/image';

export default function CraftsmanshipPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <section className="relative h-[50vh] flex items-center justify-center overflow-hidden">
        <Image 
          src="https://images.unsplash.com/photo-1598901861036-372337d19760?q=80&w=2000&auto=format&fit=crop" 
          alt="The Artisan Process" 
          fill 
          className="object-cover brightness-50"
        />
        <div className="relative z-10 text-center px-6">
          <span className="text-primary text-xs uppercase tracking-[0.6em] mb-6 block font-medium">The Artisan Process</span>
          <h1 className="text-5xl md:text-8xl font-serif text-white tracking-tight">Craftsmanship</h1>
        </div>
      </section>

      <section className="py-24 px-6 md:px-12 max-w-5xl mx-auto space-y-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
           <div className="space-y-6">
              <h2 className="text-3xl font-serif italic text-primary">The Soul of the Stitch</h2>
              <p className="text-white/60 font-light leading-relaxed text-lg">
                At Net Gate, every stitch is a commitment to excellence. We utilize traditional 
                hand-sewing techniques that have remained largely unchanged for over a century, 
                ensuring that each piece possesses a structural integrity that machine-made 
                alternatives simply cannot match.
              </p>
           </div>
           <div className="relative aspect-square border border-white/10 p-2">
              <Image src="https://images.unsplash.com/photo-1614165939020-f71f06887dfa?q=80&w=1000&auto=format&fit=crop" alt="Stitching Detail" fill className="object-cover m-2" />
           </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
           <div className="relative aspect-square border border-white/10 p-2 order-2 md:order-1">
              <Image src="/assets/boots.png" alt="Leather Quality" fill className="object-cover m-2" />
           </div>
           <div className="space-y-6 order-1 md:order-2">
              <h2 className="text-3xl font-serif italic text-primary">The Integrity of Leather</h2>
              <p className="text-white/60 font-light leading-relaxed text-lg">
                We select our hides with surgical precision. Only the finest full-grain leathers 
                from renowned tanneries make it to our atelier. This dedication to material 
                quality results in products that don't just age—they evolve.
              </p>
           </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}


