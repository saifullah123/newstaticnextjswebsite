import React from 'react';
import { Metadata } from 'next';
import AboutClient from './AboutClient';

export const metadata: Metadata = {
  title: "Our Heritage | The Net Gate Story",
  description: "Discover the journey of Net Gate, from a small Texas workshop to a global icon of luxury western fashion. Our commitment to heritage and precision.",
};

export default function AboutPage() {
  return <AboutClient />;
}
