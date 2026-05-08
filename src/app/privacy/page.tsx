import React from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <section className="pt-40 pb-24 px-6 md:px-12 max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-serif mb-12 italic">Privacy Stewardship</h1>
        <div className="space-y-8 text-white/50 font-light leading-relaxed">
          <p>At Net Gate, we hold your personal information in the same high regard as our artisan craftsmanship. We are committed to protecting your privacy and ensuring that your relationship with our brand remains confidential and secure.</p>
          <p>We collect only the information necessary to provide you with an exceptional luxury experience, including order fulfillment, personalized concierge services, and exclusive invitations to brand events.</p>
          <p>Your data is never sold or shared with third parties for marketing purposes. For a detailed overview of our data protection practices, please contact our legal concierge at legal@netgate.com.</p>
        </div>
      </section>
      <Footer />
    </main>
  );
}
