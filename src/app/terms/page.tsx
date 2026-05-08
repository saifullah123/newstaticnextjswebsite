import React from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <section className="pt-40 pb-24 px-6 md:px-12 max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-serif mb-12 italic">Terms of Engagement</h1>
        <div className="space-y-8 text-white/50 font-light leading-relaxed">
          <p>By engaging with the Net Gate digital boutique, you agree to respect the intellectual property and heritage of our brand. All designs, imagery, and narrative content are the exclusive property of Net Gate Luxury Western.</p>
          <p>Prices provided via inquiry are valid for 30 days from the date of quote. Bespoke commissions require a 50% non-refundable deposit to begin the artisan process.</p>
          <p>We reserve the right to decline any commission or order that does not align with our brand standards or artisan capacity.</p>
        </div>
      </section>
      <Footer />
    </main>
  );
}
