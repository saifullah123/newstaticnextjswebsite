import React from 'react';
import { Metadata } from 'next';
import EquestrianClient from './EquestrianClient';

export const metadata: Metadata = {
  title: "Equestrian Heritage | Professional Western Gear | Net Gate",
  description: "Handcrafted saddles, bridles, and tack engineered for performance and artisan beauty. Explore the peak of equestrian craftsmanship.",
};

export default function EquestrianPage() {
  return <EquestrianClient />;
}
