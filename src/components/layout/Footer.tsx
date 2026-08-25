'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Camera, Mail, Phone, MapPin, Instagram, Facebook, Youtube, ShieldCheck, CheckCircle2, ArrowRight } from 'lucide-react';

import Logo from '@/components/ui/Logo';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="bg-brand-dark border-t border-gray-800 text-gray-400 pt-16 pb-8 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Col */}
          <div className="space-y-4">
            <Link href="/" className="group flex items-center">
              <Logo size="md" />
            </Link>

            <p className="text-sm leading-relaxed text-gray-400 font-light">
              Crafting romantic, editorial, and timeless heirloom photography for high-end destination weddings and luxury celebrations worldwide.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-brand-charcoal border border-gray-800 flex items-center justify-center text-gray-400 hover:text-brand-gold hover:border-brand-gold/40 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-brand-charcoal border border-gray-800 flex items-center justify-center text-gray-400 hover:text-brand-gold hover:border-brand-gold/40 transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-brand-charcoal border border-gray-800 flex items-center justify-center text-gray-400 hover:text-brand-gold hover:border-brand-gold/40 transition-colors"
                aria-label="YouTube"
              >
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-lg text-white mb-4 tracking-wider uppercase">
              Quick Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/" className="hover:text-brand-gold transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-brand-gold transition-colors">
                  Portfolio & Lightbox Gallery
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-brand-gold transition-colors">
                  Wedding Packages & Pricing
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-brand-gold transition-colors">
                  About Our Studio & Team
                </Link>
              </li>
              <li>
                <Link href="/journal" className="hover:text-brand-gold transition-colors">
                  Wedding Journal & Guides
                </Link>
              </li>
              <li>
                <Link href="/booking" className="hover:text-brand-gold transition-colors text-brand-gold font-medium">
                  Check Date Availability
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="font-serif text-lg text-white mb-4 tracking-wider uppercase">
              Studio Atelier
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-brand-gold mt-1 shrink-0" />
                <span>740 Fifth Avenue, Suite 1800, New York, NY 10019</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-brand-gold shrink-0" />
                <span>+1 (212) 555-0199</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-brand-gold shrink-0" />
                <span>concierge@aurastudio.com</span>
              </li>
              <li className="pt-2">
                <a
                  href="https://wa.me/12125550199"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-950/60 border border-emerald-800/60 text-emerald-300 text-xs font-medium hover:bg-emerald-900/60 transition-colors"
                >
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  Chat on WhatsApp Business
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-serif text-lg text-white mb-4 tracking-wider uppercase">
              The AURA Journal
            </h3>
            <p className="text-xs text-gray-400 mb-4 leading-relaxed">
              Subscribe to receive wedding planning inspiration, sunset location guides, and private availability announcements.
            </p>

            {subscribed ? (
              <div className="flex items-center gap-2 p-3 rounded-lg bg-emerald-950/50 border border-emerald-800 text-emerald-300 text-xs">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>Thank you for subscribing!</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <div className="relative">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    required
                    className="w-full bg-brand-charcoal border border-gray-800 rounded-lg px-4 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-brand-gold pr-10"
                  />
                  <button
                    type="submit"
                    className="absolute right-1.5 top-1.5 bottom-1.5 px-3 bg-brand-gold text-black rounded-md hover:bg-brand-gold-light transition-colors"
                    aria-label="Subscribe"
                  >
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
                <span className="text-[10px] text-gray-500 block">
                  We respect your privacy. Unsubscribe at any time.
                </span>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-900 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>© {new Date().getFullYear()} AURA Studio Fine Art Photography. All Rights Reserved.</p>
          <div className="flex items-center space-x-6">
            <Link href="/client-login" className="hover:text-gray-400 transition-colors">
              Client Portal
            </Link>
            <Link href="/admin/login" className="hover:text-brand-gold transition-colors flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" />
              Studio Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
