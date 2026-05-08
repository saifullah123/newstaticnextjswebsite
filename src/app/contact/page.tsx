import React, { Suspense } from 'react';
import { Metadata } from 'next';
import ContactClient from './ContactClient';

export const metadata: Metadata = {
  title: "Contact Our Concierge | Net Gate Private Boutique",
  description: "Schedule a private fitting, inquire about bespoke commissions, or reach our concierge team for personalized assistance. Frontier luxury at your service.",
};

export default function ContactPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-background" />}>
      <ContactClient />
    </Suspense>
  );
}
