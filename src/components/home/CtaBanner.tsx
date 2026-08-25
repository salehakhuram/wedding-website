import Link from 'next/link';
import { Calendar, ShieldCheck, Sparkles } from 'lucide-react';

export default function CtaBanner() {
  return (
    <section className="py-24 bg-gradient-to-br from-brand-charcoal via-brand-dark to-black relative overflow-hidden">
      {/* Subtle Gold Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-brand-gold/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-8">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-gold/10 border border-brand-gold/30 text-brand-gold text-xs uppercase tracking-[0.25em]">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Limited 2026 & 2027 Dates Remaining</span>
        </div>

        <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl text-white font-light leading-tight">
          Ready to Preserve Your <span className="text-gold-gradient font-normal italic">Unforgettable Union</span>?
        </h2>

        <p className="max-w-xl mx-auto text-gray-300 font-light text-base leading-relaxed">
          Due to our intensive editorial post-production standards, we accept a strict limit of 25 weddings per calendar year. Reserve your date early to guarantee availability.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <Link
            href="/booking"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-9 py-4 rounded-full bg-gradient-to-r from-brand-gold to-brand-gold-dark text-black font-semibold text-xs uppercase tracking-[0.2em] shadow-xl hover:brightness-110 transition-all transform hover:-translate-y-1"
          >
            <Calendar className="w-4 h-4" />
            Lock In Your Wedding Date
          </Link>

          <Link
            href="/contact"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full glass-panel text-white hover:text-brand-gold text-xs uppercase tracking-[0.2em] border border-gray-700 hover:border-brand-gold/50 transition-all"
          >
            Send General Inquiry
          </Link>
        </div>

        <div className="flex items-center justify-center gap-6 text-xs text-gray-500 pt-4">
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-brand-gold" />
            24-Hour Instant Response Guarantee
          </span>
          <span className="hidden sm:inline">•</span>
          <span className="hidden sm:inline">Transparent Contracts & Escrow Deposits</span>
        </div>
      </div>
    </section>
  );
}
