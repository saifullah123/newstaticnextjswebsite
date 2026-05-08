import React from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

export default function CarePage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <section className="pt-40 pb-24 px-6 md:px-12 max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-serif mb-12 italic">Preserving the Heritage</h1>
        <div className="space-y-12 text-white/70 font-light leading-relaxed">
          <div>
            <h2 className="text-primary text-xs uppercase tracking-[0.3em] font-bold mb-4">Artisan Leather Care</h2>
            <p>Our leathers are living materials that develop character over time. To preserve their luster, avoid prolonged exposure to direct sunlight or moisture. Clean only with a soft, dry cloth and professional-grade leather conditioner every 6 months.</p>
          </div>
          <div>
            <h2 className="text-primary text-xs uppercase tracking-[0.3em] font-bold mb-4">Sterling Silver Maintenance</h2>
            <p>Hand-engraved silver will naturally develop a patina. Use a dedicated silver polishing cloth to maintain its brilliance, and avoid contact with harsh chemicals or abrasive surfaces.</p>
          </div>
          <div>
            <h2 className="text-primary text-xs uppercase tracking-[0.3em] font-bold mb-4">Storage</h2>
            <p>Always store your Net Gate pieces in the provided breathable dust bags and artisan boxes. For boots, utilize cedar trees to maintain the silhouette and manage moisture.</p>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}


