import React from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

export default function SizeGuidePage() {
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <section className="pt-40 pb-24 px-6 md:px-12 max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-serif mb-12 italic">Size & Fit Guide</h1>
        <div className="space-y-12 text-white/70 font-light">
          <p className="text-lg">Ensuring the perfect fit is essential for both comfort and the longevity of your handcrafted pieces. Please use the following tables as a general guide.</p>
          
          <div>
            <h2 className="text-primary text-xs uppercase tracking-[0.3em] font-bold mb-6">Artisan Footwear (Boots)</h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse border border-white/10 text-sm">
                <thead>
                  <tr className="bg-stone-900 text-primary">
                    <th className="border border-white/10 p-4 text-left">EU Size</th>
                    <th className="border border-white/10 p-4 text-left">US Men</th>
                    <th className="border border-white/10 p-4 text-left">US Women</th>
                    <th className="border border-white/10 p-4 text-left">UK Size</th>
                  </tr>
                </thead>
                <tbody>
                  {[40, 41, 42, 43, 44, 45].map((size, i) => (
                    <tr key={i} className="hover:bg-white/5 transition-colors">
                      <td className="border border-white/10 p-4">{size}</td>
                      <td className="border border-white/10 p-4">{7 + i}</td>
                      <td className="border border-white/10 p-4">{8.5 + i}</td>
                      <td className="border border-white/10 p-4">{6.5 + i}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div>
             <h2 className="text-primary text-xs uppercase tracking-[0.3em] font-bold mb-4">Western Apparel</h2>
             <p>Our apparel is tailored with a "Modern Frontier" fit—slim through the body but allowing for full range of motion. We recommend ordering your usual size for a contemporary look, or sizing up for a traditional relaxed fit.</p>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}


