import React from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

export default function ShippingPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <section className="pt-40 pb-24 px-6 md:px-12 max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-serif mb-12 italic">Shipping & Returns</h1>
        <div className="space-y-12 text-white/70 font-light leading-relaxed">
          <div>
            <h2 className="text-primary text-xs uppercase tracking-[0.3em] font-bold mb-4">Complimentary White-Glove Delivery</h2>
            <p>At Net Gate, we believe the luxury experience begins the moment you place your order. We offer complimentary insured shipping on all orders worldwide. Each piece is meticulously inspected, polished, and packaged in our signature artisan boxes before departure.</p>
          </div>
          <div>
            <h2 className="text-primary text-xs uppercase tracking-[0.3em] font-bold mb-4">Returns & Exchanges</h2>
            <p>We want you to be completely enamored with your Net Gate selection. If for any reason you are not satisfied, we accept returns of unworn, unaltered items within 14 days of delivery. Please note that bespoke and custom-engraved pieces are final sale and cannot be returned.</p>
          </div>
          <div>
            <h2 className="text-primary text-xs uppercase tracking-[0.3em] font-bold mb-4">International Duties</h2>
            <p>For our international clientele, please be aware that local customs duties and taxes may apply. Our concierge team is available to assist with any documentation required for a smooth transition through customs.</p>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}


