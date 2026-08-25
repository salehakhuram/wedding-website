import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

export const metadata: Metadata = {
  title: 'AURA Studio | Fine Art Wedding Photography & Editorial Lifestyle',
  description: 'Luxury destination wedding photography, pre-wedding shoots, Mehendi, Baraat, Walima and portraiture. Timeless heirloom photography for couples worldwide.',
  keywords: ['wedding photography', 'luxury wedding photographer', 'destination wedding', 'Baraat photography', 'Walima photography', 'Mehendi photos', 'editorial wedding photographer'],
  openGraph: {
    title: 'AURA Studio | Fine Art Wedding Photography',
    description: 'Timeless heirloom photography for high-end destination weddings.',
    url: 'https://aurastudio.com',
    siteName: 'AURA Studio',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1200&auto=format&fit=crop',
        width: 1200,
        height: 630,
        alt: 'AURA Studio Luxury Wedding Photography Showcase',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className="bg-brand-dark text-gray-200 min-h-screen flex flex-col selection:bg-brand-gold selection:text-black">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
