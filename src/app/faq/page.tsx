import React from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

export default function FAQPage() {
  const faqs = [
    { q: "How long does a custom saddle take to create?", a: "A bespoke saddle typically requires 12 to 16 weeks of artisan labor, depending on the complexity of the tooling and silver work." },
    { q: "Do you offer international shipping?", a: "Yes, we provide complimentary insured international shipping to over 50 countries." },
    { q: "Can I visit the Fort Worth boutique?", a: "Absolutely. We welcome clients to our flagship boutique for private fittings and design consultations. Please contact our concierge to schedule an appointment." },
    { q: "What types of leather do you use?", a: "We source exclusively from the top 1% of global tanneries, specializing in Grade-A full-grain cowhide, as well as ethically sourced exotic hides for bespoke commissions." }
  ];

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <section className="pt-40 pb-24 px-6 md:px-12 max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-serif mb-12 italic">Common Inquiries</h1>
        <div className="space-y-12">
          {faqs.map((faq, i) => (
            <div key={i} className="border-b border-white/5 pb-8">
              <h3 className="text-lg font-serif mb-4 text-primary italic">{faq.q}</h3>
              <p className="text-white/60 font-light leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>
      <Footer />
    </main>
  );
}


