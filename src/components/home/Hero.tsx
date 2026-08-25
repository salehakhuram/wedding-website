'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Calendar, ArrowRight, Award, Sparkles, Heart } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden">
      {/* Background Editorial Media with Dark Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1544078751-58fee2d8a03b?q=80&w=2000&auto=format&fit=crop"
          alt="AURA Luxury Pakistani Wedding Photography Hero"
          fill
          priority
          quality={90}
          className="object-cover object-center scale-105 animate-fade-in"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/70 to-black/60" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-transparent via-black/40 to-brand-dark" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-12">
        {/* Floating Luxury Tag */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-card border-brand-gold/30 text-brand-gold text-xs uppercase tracking-[0.25em] mb-8 shadow-2xl animate-fade-in">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Luxury Destination & Traditional Wedding Photographers</span>
        </div>

        {/* Main Headline */}
        <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl font-light text-white tracking-wide leading-[1.1] mb-6">
          Capturing <span className="font-italic text-gold-gradient font-normal">Royal Heritage</span> & Regal Elegance
        </h1>

        {/* Subtitle */}
        <p className="max-w-2xl mx-auto text-base sm:text-lg text-gray-300 font-light leading-relaxed mb-10">
          Bespoke photography for Mehendi, Nikkah, Baraat & Walima celebrations. Preserving high-fashion bridal couture, intimate family moments, and heirloom memories worldwide.
        </p>

        {/* Action CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/booking"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-gradient-to-r from-brand-gold to-brand-gold-dark text-black font-semibold text-xs uppercase tracking-[0.2em] shadow-xl hover:brightness-110 transition-all transform hover:-translate-y-1"
          >
            <Calendar className="w-4 h-4" />
            Check Date Availability
          </Link>

          <Link
            href="/gallery"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full glass-panel text-white hover:text-brand-gold text-xs uppercase tracking-[0.2em] border border-gray-700 hover:border-brand-gold/50 transition-all"
          >
            Explore Portfolio
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Stats Row */}
        <div className="mt-16 pt-12 border-t border-white/10 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
          <div className="space-y-1">
            <p className="font-serif text-3xl sm:text-4xl text-brand-gold">350+</p>
            <p className="text-[10px] uppercase tracking-widest text-gray-400">Weddings Captured</p>
          </div>
          <div className="space-y-1">
            <p className="font-serif text-3xl sm:text-4xl text-brand-gold">14</p>
            <p className="text-[10px] uppercase tracking-widest text-gray-400">Countries Traveled</p>
          </div>
          <div className="space-y-1">
            <p className="font-serif text-3xl sm:text-4xl text-brand-gold">15+</p>
            <p className="text-[10px] uppercase tracking-widest text-gray-400">International Awards</p>
          </div>
          <div className="space-y-1">
            <p className="font-serif text-3xl sm:text-4xl text-brand-gold">100%</p>
            <p className="text-[10px] uppercase tracking-widest text-gray-400">Five-Star Reviews</p>
          </div>
        </div>
      </div>
    </section>
  );
}
