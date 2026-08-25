'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Camera, Calendar, Menu, X, Lock, Sparkles } from 'lucide-react';

import Logo from '@/components/ui/Logo';

const NAV_LINKS = [
  { name: 'Home', href: '/' },
  { name: 'Portfolio', href: '/gallery' },
  { name: 'About', href: '/about' },
  { name: 'Services & Pricing', href: '/services' },
  { name: 'Journal', href: '/journal' },
  { name: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'glass-nav py-4 shadow-2xl' : 'bg-gradient-to-b from-black/80 to-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-6">
        <div className="flex items-center justify-between">
          {/* Brand Logo */}
          <Link href="/" className="group flex items-center shrink-0 -ml-1 sm:-ml-2 lg:-ml-3">
            <Logo size="md" />
          </Link>

          {/* Desktop Navigation - Centered Between Logo and Right Group */}
          <nav className="hidden lg:flex items-center justify-center flex-1 mx-6 xl:mx-10 space-x-6 xl:space-x-8">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-sm uppercase tracking-widest transition-all duration-300 relative py-1 whitespace-nowrap ${isActive
                      ? 'text-brand-gold font-medium'
                      : 'text-gray-300 hover:text-white'
                    }`}
                >
                  {link.name}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 w-full h-[2px] bg-brand-gold rounded-full" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Action Buttons - Grouped on Right with Clear Spacing */}
          <div className="hidden lg:flex items-center space-x-3 xl:space-x-4 shrink-0 pl-8 xl:pl-12">
            <Link
              href="/client-login"
              className="text-xs uppercase tracking-wider text-gray-400 hover:text-brand-gold flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-gray-800 hover:border-brand-gold/40 transition-colors whitespace-nowrap"
            >
              <Lock className="w-3.5 h-3.5" />
              Client Login
            </Link>

            <Link
              href="/booking"
              className="relative inline-flex items-center gap-2 px-5 xl:px-6 py-2.5 rounded-full bg-gradient-to-r from-brand-gold to-brand-gold-dark text-black text-xs font-semibold uppercase tracking-wider hover:brightness-110 transition-all transform hover:-translate-y-0.5 shadow-lg shadow-brand-gold/20 whitespace-nowrap"
            >
              <Calendar className="w-4 h-4" />
              Book Your Date
            </Link>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="lg:hidden flex items-center gap-3">
            <Link
              href="/booking"
              className="px-3.5 py-1.5 rounded-full bg-brand-gold text-black text-xs font-semibold uppercase tracking-wider"
            >
              Book
            </Link>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="p-2 rounded-lg border border-gray-800 text-gray-300 hover:text-white focus:outline-none"
              aria-label="Toggle Navigation Menu"
            >
              {mobileOpen ? <X className="w-6 h-6 text-brand-gold" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 top-[73px] bg-black/95 backdrop-blur-2xl z-40 border-t border-gray-800 flex flex-col justify-between p-6 animate-fade-in">
          <div className="space-y-6 pt-4">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`block font-serif text-2xl tracking-wide transition-colors ${isActive ? 'text-brand-gold font-medium' : 'text-gray-300 hover:text-white'
                    }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>

          <div className="space-y-4 pb-8 border-t border-gray-800 pt-6">
            <Link
              href="/client-login"
              onClick={() => setMobileOpen(false)}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-full border border-gray-700 text-gray-300 text-sm font-medium tracking-wider"
            >
              <Lock className="w-4 h-4 text-brand-gold" />
              Client Proofing Portal
            </Link>

            <Link
              href="/booking"
              onClick={() => setMobileOpen(false)}
              className="w-full flex items-center justify-center gap-2 py-3.5 rounded-full bg-brand-gold text-black font-semibold text-sm uppercase tracking-wider"
            >
              <Calendar className="w-4 h-4" />
              Check Availability & Book Date
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
