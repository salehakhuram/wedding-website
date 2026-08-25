import Image from 'next/image';
import Link from 'next/link';
import { Award, CheckCircle2, Heart, ArrowRight } from 'lucide-react';

export default function AboutTeaser() {
  return (
    <section className="py-24 bg-brand-charcoal relative overflow-hidden border-y border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Image Composite */}
          <div className="lg:col-span-6 relative">
            <div className="relative h-[480px] sm:h-[550px] w-full rounded-2xl overflow-hidden glass-card">
              <Image
                src="https://images.unsplash.com/photo-1594552072238-b8a33785b261?q=80&w=1200&auto=format&fit=crop"
                alt="AURA Fine Art Pakistani Bridal Portraiture"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            </div>

            {/* Floating Credentials Badge */}
            <div className="absolute -bottom-6 -right-2 sm:right-6 bg-brand-dark/95 backdrop-blur-xl border border-brand-gold/40 p-6 rounded-2xl shadow-2xl max-w-xs space-y-2">
              <div className="flex items-center gap-2 text-brand-gold">
                <Award className="w-5 h-5 shrink-0" />
                <span className="text-xs uppercase tracking-widest font-semibold">Junebug Top 50</span>
              </div>
              <p className="text-xs text-gray-300 font-light leading-relaxed">
                Voted International Wedding Photographer of the Year 2025 by Global Editorial Guild.
              </p>
            </div>
          </div>

          {/* Text Story Column */}
          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs uppercase tracking-[0.25em] text-brand-gold font-medium block">
              The Atelier Philosophy
            </span>

            <h2 className="font-serif text-3xl sm:text-5xl text-white font-light leading-tight">
              We Don’t Just Take Photos. We Preserve <span className="text-gold-gradient font-normal italic">Family Legacies</span>.
            </h2>

            <p className="text-gray-300 font-light text-base leading-relaxed">
              Founded by master photographer Julian Vance, AURA Studio was built on a singular vision: to elevate wedding imagery into fine art heirlooms. We combine medium-format clarity with cinematic color grading and discreet documentary coverage.
            </p>

            <div className="space-y-3 pt-2">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-brand-gold mt-0.5 shrink-0" />
                <div>
                  <h4 className="text-sm font-semibold text-white">Discreet Editorial Direction</h4>
                  <p className="text-xs text-gray-400">Guiding you with natural ease while preserving unscripted emotional intimacy.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-brand-gold mt-0.5 shrink-0" />
                <div>
                  <h4 className="text-sm font-semibold text-white">Medium Format & 4K Aerial Coverage</h4>
                  <p className="text-xs text-gray-400">High-dynamic range sensors rendering rich fabrics, subtle skin tones, and grand architecture.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-brand-gold mt-0.5 shrink-0" />
                <div>
                  <h4 className="text-sm font-semibold text-white">Handcrafted Italian Leather Albums</h4>
                  <p className="text-xs text-gray-400">Archival museum grade paper engineered to resist fading for over 100 years.</p>
                </div>
              </div>
            </div>

            <div className="pt-4">
              <Link
                href="/about"
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-brand-dark border border-brand-gold/40 text-brand-gold text-xs uppercase tracking-widest hover:bg-brand-gold hover:text-black transition-all"
              >
                Read Our Story & Meet The Team
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
