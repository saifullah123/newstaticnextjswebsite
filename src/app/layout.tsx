import type { Metadata } from "next";
import { Cormorant_Garamond, Montserrat } from "next/font/google";
import { CartProvider } from "@/context/CartContext";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Net Gate | Premium Luxury Western Fashion & Equestrian Boutique",
  description: "Experience handcrafted luxury western fashion, premium horse tack, and artisan craftsmanship. Net Gate brings the spirit of the rodeo to high-end boutiques.",
  keywords: ["western fashion", "luxury rodeo", "equestrian style", "handcrafted boots", "artisan saddles", "Net Gate"],
  openGraph: {
    title: "Net Gate | Luxury Western Boutique",
    description: "Handcrafted western luxury for the modern equestrian.",
    type: "website",
    locale: "en_US",
    siteName: "Net Gate",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${montserrat.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <CartProvider>
          {/* Global Structured Data */}
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "Organization",
                "name": "Net Gate",
                "url": "https://netgate.com",
                "logo": "https://netgate.com/logo.png",
                "sameAs": [
                  "https://instagram.com/netgate",
                  "https://facebook.com/netgate"
                ]
              })
            }}
          />
          {children}
        </CartProvider>
      </body>
    </html>
  );
}
