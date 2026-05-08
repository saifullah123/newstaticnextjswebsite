import React from 'react';
import Link from 'next/link';
import { Mail, Phone, MapPin, Camera, MessageCircle, Share2 } from 'lucide-react';

const footerLinks = [
  {
    title: 'Collections',
    links: [
      { name: 'Western Wear', href: '/shop' },
      { name: 'Artisan Boots', href: '/shop' },
      { name: 'Horse Tack', href: '/equestrian' },
      { name: 'Saddle Pads', href: '/equestrian' },
      { name: 'Accessories', href: '/shop' },
    ],
  },
  {
    title: 'Client Services',
    links: [
      { name: 'Custom Orders', href: '/custom' },
      { name: 'Shipping & Returns', href: '/shipping' },
      { name: 'Size Guide', href: '/size-guide' },
      { name: 'Care Instructions', href: '/care' },
      { name: 'FAQ', href: '/faq' },
    ],
  },
  {
    title: 'About',
    links: [
      { name: 'Our Heritage', href: '/about' },
      { name: 'Craftsmanship', href: '/craftsmanship' },
      { name: 'The Lookbook', href: '/lookbook' },
      { name: 'Blog', href: '/blog' },
      { name: 'Contact Us', href: '/contact' },
    ],
  },
];

export const Footer = () => {
  return (
    <footer className="bg-black border-t border-white/5 pt-20 pb-10 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-20">
          {/* Brand Info */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-block mb-6">
              <span className="text-3xl font-serif tracking-[0.2em] uppercase">Net Gate</span>
              <p className="text-[10px] uppercase tracking-[0.4em] text-primary mt-1">Luxury Western</p>
            </Link>
            <p className="text-white/60 font-light max-w-sm mb-8 leading-relaxed">
              Crafting premium western luxury for those who respect the heritage of the rodeo and the elegance of equestrian life. Handmade with passion, worn with pride.
            </p>
            <div className="flex space-x-5">
              <Link href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:border-primary hover:text-primary transition-all duration-300" title="Instagram">
                <Camera size={18} strokeWidth={1.5} />
              </Link>
              <Link href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:border-primary hover:text-primary transition-all duration-300" title="Facebook">
                <MessageCircle size={18} strokeWidth={1.5} />
              </Link>
              <Link href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:border-primary hover:text-primary transition-all duration-300" title="Twitter">
                <Share2 size={18} strokeWidth={1.5} />
              </Link>
            </div>
          </div>

          {/* Links */}
          {footerLinks.map((section) => (
            <div key={section.title}>
              <h4 className="text-sm uppercase tracking-widest font-semibold mb-6 text-primary/80">{section.title}</h4>
              <ul className="space-y-4">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <Link href={link.href} className="text-white/40 hover:text-white transition-colors duration-300 text-sm font-light tracking-wide">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter & Contact */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 border-y border-white/5 py-12 mb-12">
          <div className="lg:col-span-2">
            <h3 className="text-2xl font-serif mb-4 italic tracking-wide">Join The Inner Circle</h3>
            <p className="text-white/50 text-sm mb-6 max-w-md">Subscribe to receive exclusive access to new collections and bespoke event invitations.</p>
            <form className="flex max-w-md">
              <input 
                type="email" 
                placeholder="EMAIL ADDRESS" 
                className="bg-transparent border-b border-white/20 py-3 px-1 text-sm flex-grow focus:outline-none focus:border-primary transition-colors tracking-widest"
              />
              <button className="border-b border-white/20 py-3 px-6 text-xs uppercase tracking-[0.2em] font-bold hover:text-primary transition-colors">
                Subscribe
              </button>
            </form>
          </div>
          <div className="space-y-4">
            <h4 className="text-sm uppercase tracking-widest font-semibold text-primary/80 mb-6">Concierge</h4>
            <div className="flex items-center space-x-3 text-white/60 text-sm">
              <Phone size={16} className="text-primary" />
              <span>+1 (800) NET-GATE</span>
            </div>
            <div className="flex items-center space-x-3 text-white/60 text-sm">
              <Mail size={16} className="text-primary" />
              <span>concierge@netgate.com</span>
            </div>
            <div className="flex items-center space-x-3 text-white/60 text-sm pt-2">
              <MapPin size={16} className="text-primary" />
              <span className="leading-relaxed">Avenue of the Stars,<br />Fort Worth, Texas</span>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center text-[10px] uppercase tracking-[0.2em] text-white/30">
          <p>© {new Date().getFullYear()} Net Gate Luxury Western. All Rights Reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
            <Link href="/cookies" className="hover:text-white transition-colors">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};


