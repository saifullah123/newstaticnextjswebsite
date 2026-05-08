import React from 'react';
import { Metadata } from 'next';
import CategoriesClient from './CategoriesClient';

export const metadata: Metadata = {
  title: "Collections | Explore Our Western Departments | Net Gate",
  description: "Browse the curated departments of Net Gate, from artisan footwear to professional equestrian gear. Discover the depth of western craftsmanship.",
};

export default function CategoriesPage() {
  return <CategoriesClient />;
}
