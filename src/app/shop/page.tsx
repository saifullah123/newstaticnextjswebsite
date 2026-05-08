import React from 'react';
import { Metadata } from 'next';
import ShopClient from './ShopClient';

export const metadata: Metadata = {
  title: "Boutique | Net Gate Luxury Western Collections",
  description: "Explore our curated collection of premium western wear, artisan boots, and equestrian heritage gear. Handcrafted luxury for the modern frontier.",
  openGraph: {
    title: "Net Gate Boutique | Premium Western Collections",
    description: "Explore our curated collection of premium western wear and artisan boots.",
    images: ["https://netgate.com/shop-og-image.png"]
  }
};

export default function ShopPage() {
  return <ShopClient />;
}
