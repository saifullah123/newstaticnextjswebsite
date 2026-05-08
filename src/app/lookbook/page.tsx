import React from 'react';
import { Metadata } from 'next';
import LookbookClient from './LookbookClient';

export const metadata: Metadata = {
  title: "The Lookbook | Exclusive Western Couture | Net Gate",
  description: "Explore our digital archive of bespoke western show shirts and artisan craftsmanship. Real-time updates from our Fort Worth atelier.",
};

export default function LookbookPage() {
  return <LookbookClient />;
}
