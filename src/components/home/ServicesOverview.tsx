import Link from 'next/link';
import { Camera, Sparkles, Heart, Crown, ArrowRight, ShieldCheck } from 'lucide-react';

const SERVICES = [
  {
    icon: Crown,
    title: 'Baraat & Nikkah Coverage',
    description: 'Comprehensive coverage of your Nikkah contract signing and grand Baraat arrival. Includes senior lead photographers, drone coverage, and high-res edits.',
    price: 'Starting at $2,800',
    slug: 'wedding-coverage',
  },
  {
    icon: Heart,
    title: 'Walima Reception Grandeur',
    description: 'Bespoke coverage of your evening Walima banquet, stage setup, formal family group portraits, and couples fine-art portraits.',
    price: 'Starting at $2,200',
    slug: 'walima-coverage',
  },
  {
    icon: Sparkles,
    title: 'Mehendi & Mayun Celebrations',
    description: 'Vibrant color-graded coverage capturing intricate bridal henna art, floral jewelry, dholki songs, and family dance performances.',
    price: 'Starting at $1,800',
    slug: 'mehendi-sangeet',
  },
  {
    icon: Camera,
    title: 'Bridal Couture & Royal Portraiture',
    description: 'High-fashion portraiture showcasing intricate zardozi embroidery, Kundan & Passa jewelry, and solo bridal heirlooms.',
    price: 'Starting at $950',
    slug: 'bridal-portraits',
  },
];

export default function ServicesOverview() {
  return (
    <section className="py-24 bg-brand-dark relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs uppercase tracking-[0.25em] text-brand-gold font-medium block">
            Bespoke Photography Offerings
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl text-white font-light">
            Services & Investment
          </h2>
          <p className="text-gray-400 text-sm font-light leading-relaxed">
            Every celebration is unique. We tailor our shooting timelines, lighting setups, and album options to complement your vision.
          </p>
        </div>

        {/* Services Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((srv, idx) => {
            const Icon = srv.icon;
            return (
              <div
                key={idx}
                className="glass-card p-8 rounded-2xl flex flex-col justify-between space-y-6 group"
              >
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-brand-charcoal border border-brand-gold/30 flex items-center justify-center text-brand-gold group-hover:bg-brand-gold group-hover:text-black transition-all">
                    <Icon className="w-6 h-6" />
                  </div>

                  <h3 className="font-serif text-xl text-white font-normal group-hover:text-brand-gold transition-colors">
                    {srv.title}
                  </h3>

                  <p className="text-xs text-gray-400 font-light leading-relaxed">
                    {srv.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-gray-800 flex items-center justify-between">
                  <span className="text-xs text-brand-gold font-semibold uppercase tracking-wider">
                    {srv.price}
                  </span>
                  <Link
                    href="/services"
                    className="w-8 h-8 rounded-full bg-brand-charcoal border border-gray-800 flex items-center justify-center text-gray-400 group-hover:text-white group-hover:border-brand-gold transition-colors"
                    aria-label={`Learn more about ${srv.title}`}
                  >
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Pricing CTA Banner */}
        <div className="mt-12 text-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-gradient-to-r from-brand-gold to-brand-gold-dark text-black text-xs font-semibold uppercase tracking-widest hover:brightness-110 transition-all shadow-lg shadow-brand-gold/10"
          >
            Compare Full Package Pricing & Add-ons
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
