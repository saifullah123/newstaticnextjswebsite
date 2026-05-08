import React from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

export default function CookiesPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <section className="pt-40 pb-24 px-6 md:px-12 max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-serif mb-12 italic">Digital Preferences</h1>
        <div className="space-y-8 text-white/50 font-light leading-relaxed">
          <p>We use essential digital identifiers to enhance your navigation of our boutique and to remember your preferences across sessions.</p>
          <p>These identifiers allow us to understand how you interact with our lookbooks and collections, helping us to refine our digital experience for all our clientele.</p>
          <p>You may manage your digital preferences through your browser settings, though some features of our boutique may be limited without them.</p>
        </div>
      </section>
      <Footer />
    </main>
  );
}
