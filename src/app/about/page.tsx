import Image from 'next/image';
import Link from 'next/link';
import { Camera, Award, ShieldCheck, Heart, Sparkles, CheckCircle, ArrowRight } from 'lucide-react';

const TEAM = [
  {
    name: 'Julian Vance',
    role: 'Founder & Principal Director',
    bio: '12 years capturing luxury destination weddings across Europe, Asia, and the Americas. Formerly staff editorial photographer for Vogue Weddings.',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=800&auto=format&fit=crop',
  },
  {
    name: 'Amina Mansoor',
    role: 'Senior Lead Photographer',
    bio: 'Specialist in South Asian heritage celebrations, Mehendi color grading, and intimate bridal couture portraiture.',
    image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=800&auto=format&fit=crop',
  },
  {
    name: 'Mateo Rossi',
    role: 'Director of Cinematography',
    bio: 'Master of 4K aerial drone composition and cinematic 35mm film emulation reels.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800&auto=format&fit=crop',
  },
];

const PRESS = [
  'VOGUE WEDDINGS',
  'JUNEBUG WEDDINGS',
  'HARPER’S BAZAAR BRIDES',
  'BRIDES MAGAZINE',
  'STYLE ME PRETTY',
];

export default function AboutPage() {
  return (
    <div className="pt-32 pb-24 bg-brand-dark min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Story Banner */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24">
          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs uppercase tracking-[0.25em] text-brand-gold font-medium block">
              Behind The Lens
            </span>
            <h1 className="font-serif text-4xl sm:text-6xl text-white font-light leading-tight">
              Crafting Heirloom Art for <span className="text-gold-gradient italic font-normal">Generations</span>.
            </h1>
            <p className="text-gray-300 text-base font-light leading-relaxed">
              We believe a wedding photograph should do more than depict an event — it should evoke the scent of flowers, the weight of velvet bridal robes, and the silent breath taken right before walking down the aisle.
            </p>
            <p className="text-gray-400 text-sm font-light leading-relaxed">
              Based between New York, Islamabad, and Milan, AURA Studio serves a discerning global clientele. We limit our bookings to ensure every single frame undergoes master hand-retouching and bespoke color science.
            </p>

            <div className="pt-4 flex items-center gap-4">
              <Link
                href="/booking"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-brand-gold text-black text-xs font-semibold uppercase tracking-widest hover:bg-brand-gold-light transition-all"
              >
                Book Your Wedding Date
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 relative h-[500px] rounded-2xl overflow-hidden glass-card">
            <Image
              src="https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1200&auto=format&fit=crop"
              alt="AURA Studio Team in Action"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>

        {/* Press Badges */}
        <div className="py-12 border-y border-gray-800 mb-24">
          <p className="text-center text-xs uppercase tracking-[0.25em] text-gray-500 mb-8 font-medium">
            Featured In World-Class Publications
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-16 text-gray-400 font-serif text-lg sm:text-2xl font-light tracking-widest">
            {PRESS.map((name) => (
              <span key={name} className="hover:text-brand-gold transition-colors cursor-default">
                {name}
              </span>
            ))}
          </div>
        </div>

        {/* Team Grid */}
        <div className="mb-24">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="text-xs uppercase tracking-[0.25em] text-brand-gold font-medium block">
              The Creative Team
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl text-white font-light">
              Meet Our Lead Directors
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TEAM.map((member) => (
              <div key={member.name} className="glass-card p-6 rounded-2xl space-y-4 text-center group">
                <div className="relative w-40 h-40 rounded-full overflow-hidden mx-auto border-2 border-brand-gold/40 group-hover:border-brand-gold transition-colors">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    sizes="160px"
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>

                <div>
                  <h3 className="font-serif text-2xl text-white font-normal">{member.name}</h3>
                  <p className="text-xs text-brand-gold uppercase tracking-widest mt-0.5">{member.role}</p>
                </div>

                <p className="text-xs text-gray-400 font-light leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Equipment & Quality Promise */}
        <div className="glass-panel p-8 sm:p-12 rounded-3xl border-brand-gold/30">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="space-y-4">
              <span className="text-xs uppercase tracking-widest text-brand-gold flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                Technical Excellence & Equipment
              </span>
              <h3 className="font-serif text-3xl text-white font-light">
                Medium Format Cameras & 4K Cinema Sensors
              </h3>
              <p className="text-xs text-gray-300 font-light leading-relaxed">
                We shoot using Hasselblad X2D 100C medium-format bodies, Leica M11 rangefinders, and Sony FX6 cine cameras paired with prime Master Lenses to ensure unparalleled dynamic range, skin texture realism, and rich shadow detail.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 text-xs">
              <div className="p-4 rounded-xl bg-brand-charcoal border border-gray-800 space-y-1">
                <p className="font-semibold text-brand-gold">100 Megapixel Clarity</p>
                <p className="text-gray-400 text-[11px]">Enables ultra high-resolution gallery printing up to 60x40 inches.</p>
              </div>
              <div className="p-4 rounded-xl bg-brand-charcoal border border-gray-800 space-y-1">
                <p className="font-semibold text-brand-gold">Dual Card Redundancy</p>
                <p className="text-gray-400 text-[11px]">Instant double backup in-camera to guarantee zero lost memories.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
