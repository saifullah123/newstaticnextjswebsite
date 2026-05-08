'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { motion } from 'framer-motion';
import { ShoppingBag, Heart, Share2, Ruler, ShieldCheck, Truck } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';

import { products } from '@/data/products';
import { ProductCard } from '@/components/ui/ProductCard';

function ProductDetailsContent() {
  const searchParams = useSearchParams();
  const [isMounted, setIsMounted] = useState(false);
  
  useEffect(() => {
    setIsMounted(true);
  }, []);

  const productId = searchParams.get('id') || 'W-201';
  
  // Find product from data first for reliability on refresh
  const product = products.find(p => p.id === productId);
  
  const productName = product?.name || searchParams.get('name') || 'Artisan Piece';
  const productImage = product?.image || searchParams.get('image') || '/assets/boots.png';
  const productCategory = product?.category || searchParams.get('category') || 'Collection';
  const productTags = searchParams.get('tags') || '';
  
  // Dynamic logic for Shirt vs Boots
  const isShirt = productName.toLowerCase().includes('shirt') || productId.startsWith('W-');
  
  const productData = {
    description: isShirt 
      ? "Experience the pinnacle of western show apparel. Handcrafted from premium technical stretch fabric, this shirt features intricate crystal embellishments and artisan-stitched detailing. Engineered for both comfort and unmatched style."
      : "Experience the pinnacle of western footwear. Handcrafted from premium Grade-A full-grain leather, these boots feature intricate tonal stitching and a classic pointed toe silhouette.",
    details: isShirt
      ? [
          "Premium Technical Stretch Fabric",
          "Genuine Crystal Embellishments",
          "Hand-stitched detailing",
          "Breathable & Moisture-wicking",
          "Tailored Athletic Fit",
          "Reinforced Collar & Cuffs"
        ]
      : [
          "100% Genuine Artisan Leather",
          "Hand-stitched detailing",
          "Reinforced Goodyear welt construction",
          "Ergonomic cushioned insole",
          "Silver-tone spur rest",
          "Signature Net Gate luxury lining"
        ],
    sizes: isShirt ? ['S', 'M', 'L', 'XL', 'XXL'] : ['40', '41', '42', '43', '44', '45'],
    images: product?.gallery 
      ? [productImage, ...product.gallery, '/assets/chart.png']
      : isShirt 
        ? [productImage, '/assets/chart.png']
        : [productImage, "https://lh3.googleusercontent.com/d/1eYs_RdNDut-o7rCOgDfAceIuIeTO6dQU", "https://lh3.googleusercontent.com/d/13xd3lheAbPdc4j-zNHzt6acZEZWehz-v"]
  };

  const [selectedSize, setSelectedSize] = useState(productData.sizes[2]);
  const [mainImage, setMainImage] = useState(productData.images[0]);

  // Sync mainImage when product data loads or changes
  React.useEffect(() => {
    setMainImage(productData.images[0]);
  }, [productData.images[0]]);

  const relatedProducts = products
    .filter(p => p.category === productCategory && p.id !== productId)
    .slice(0, 4);

  if (!isMounted) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-12 h-12 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      
      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org/",
            "@type": "Product",
            "name": productName,
            "image": [
              `https://netgate.com${productData.images[0]}`
            ],
            "description": productData.description,
            "sku": productId,
            "keywords": productTags,
            "brand": {
              "@type": "Brand",
              "name": "Net Gate"
            },
            "offers": {
              "@type": "Offer",
              "url": `https://netgate.com/shop/product-details?id=${productId}`,
              "priceCurrency": "USD",
              "availability": "https://schema.org/InStock"
            }
          })
        }}
      />
      
      <div className="pt-32 pb-24 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24" component-name="product-detail-container">
          {/* Image Gallery */}
          <div className="space-y-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="relative aspect-[4/5] bg-stone-900 overflow-hidden group"
            >
              {mainImage.startsWith('http') ? (
                <img 
                  src={mainImage} 
                  alt={productName} 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                />
              ) : (
                <Image 
                  src={mainImage} 
                  alt={productName} 
                  fill 
                  className="object-cover transition-transform duration-1000 group-hover:scale-105"
                />
              )}
              <div className="absolute top-6 left-6">
                 <span className="bg-primary text-black text-[10px] font-bold px-3 py-1 uppercase tracking-widest">Premium Selection</span>
              </div>
            </motion.div>
            
            <div className="grid grid-cols-3 gap-4">
              {productData.images.map((img, i) => (
                <button 
                  key={i}
                  onClick={() => setMainImage(img)}
                  className={`relative aspect-square bg-stone-900 overflow-hidden border-2 transition-colors ${mainImage === img ? 'border-primary' : 'border-transparent'}`}
                >
                  {img.startsWith('http') ? (
                    <img src={img} alt={`${productName} ${i}`} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                  ) : (
                    <Image src={img} alt={`${productName} ${i}`} fill className="object-cover" />
                  )}
                </button>
              ))}
            </div>
            
          </div>

          {/* Product Info */}
          <div className="flex flex-col">
            <div className="mb-10">
              <span className="text-primary text-xs uppercase tracking-[0.4em] mb-4 block font-semibold">
                {productCategory} Collection • REF: {productId}
              </span>
              <h1 className="text-4xl md:text-6xl font-serif mb-6 leading-tight">{productName}</h1>
              <div className="h-px w-24 bg-primary/30 mb-8" />
              <p className="text-white/60 font-light leading-relaxed mb-10 text-lg italic">
                {productData.description}
              </p>
            </div>

            {/* Size Selection */}
            <div className="mb-10">
              <div className="flex justify-between items-center mb-6">
                <h4 className="text-xs uppercase tracking-[0.3em] font-bold text-white/40">Select Size ({isShirt ? 'US' : 'EU'})</h4>
                <button className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-primary hover:text-white transition-colors">
                  <Ruler size={14} /> Size Guide
                </button>
              </div>
              <div className="grid grid-cols-5 gap-3">
                {productData.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`py-4 border text-xs tracking-widest transition-all ${
                      selectedSize === size 
                        ? 'border-primary bg-primary text-black font-bold' 
                        : 'border-white/10 hover:border-white/40 text-white'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Link 
                href={`/contact?id=${productId}&name=${encodeURIComponent(productName)}&image=${encodeURIComponent(productImage)}`} 
                className="flex-grow py-5 bg-white text-black font-bold uppercase tracking-[0.3em] text-xs flex items-center justify-center gap-3 hover:bg-primary transition-colors duration-300">
                <ShoppingBag size={18} /> Inquire For Pricing
              </Link>
              <button className="px-6 py-5 border border-white/10 hover:border-white transition-colors">
                <Heart size={20} strokeWidth={1.5} />
              </button>
              <button className="px-6 py-5 border border-white/10 hover:border-white transition-colors">
                <Share2 size={20} strokeWidth={1.5} />
              </button>
            </div>

            {/* Product Details List */}
             <div className="space-y-4 pt-10 border-t border-white/5">
                <h4 className="text-xs uppercase tracking-[0.3em] font-bold text-white/40 mb-6">Product Highlights</h4>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-y-4">
                  {productData.details.map((detail, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm font-light text-white/60">
                       <span className="w-1 h-1 bg-primary rounded-full mt-2" />
                       {detail}
                    </li>
                  ))}
                </ul>
             </div>

            {/* Reassurance */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-16 pt-10 border-t border-white/5">
               <div className="flex items-center gap-4 text-white/40">
                  <Truck size={20} className="text-primary" />
                  <span className="text-[10px] uppercase tracking-widest font-bold">Complimentary Delivery</span>
               </div>
               <div className="flex items-center gap-4 text-white/40">
                  <ShieldCheck size={20} className="text-primary" />
                  <span className="text-[10px] uppercase tracking-widest font-bold">Artisan Lifetime Warranty</span>
               </div>
            </div>
          </div>
        </div>

        {/* Related Products Section */}
        {relatedProducts.length > 0 && (
          <section className="mt-32 pt-24 border-t border-white/5">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
              <div>
                <span className="text-primary text-xs uppercase tracking-[0.4em] mb-4 block font-semibold">Artisan Selections</span>
                <h2 className="text-4xl md:text-5xl font-serif italic">Complete The Look</h2>
              </div>
              <Link href="/shop" className="text-xs uppercase tracking-[0.3em] font-bold pb-2 border-b border-white/10 hover:border-primary transition-all">
                View Collection
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {relatedProducts.map((product) => (
                <ProductCard key={product.id} {...product} />
              ))}
            </div>
          </section>
        )}
      </div>

      <Footer />
    </main>
  );
}

export default function ProductDetailPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-12 h-12 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    }>
      <ProductDetailsContent />
    </Suspense>
  );
}



