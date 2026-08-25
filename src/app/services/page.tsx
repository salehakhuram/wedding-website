'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Check, Sparkles, Crown, Camera, ArrowRight, Download, Calculator, ShieldCheck } from 'lucide-react';

const PACKAGES = [
  {
    name: 'Essential Collection',
    slug: 'essential',
    tagline: 'Ideal for intimate ceremonies and refined micro-weddings.',
    price: 2800,
    deposit: 800,
    duration: '6 Hours Coverage',
    photosCount: '400+ Color-Graded High-Res Photos',
    popular: false,
    includes: [
      'Lead Photographer + Assistant',
      '6 Hours of Continuous High-Resolution Coverage',
      '400+ High-Resolution Hand-Edited Digital Images',
      'Private Online Proofing Gallery with 10-Year Cloud Storage',
      'Print Release & High-Speed Full Resolution Downloads',
      'Sneak Peek Highlights delivered within 48 Hours',
    ],
  },
  {
    name: 'Signature Collection',
    slug: 'signature',
    tagline: 'Our most requested comprehensive full-day wedding experience.',
    price: 4500,
    deposit: 1200,
    duration: '10 Hours Coverage',
    photosCount: '750+ Color-Graded High-Res Photos',
    popular: true,
    includes: [
      '2 Senior Lead Photographers + Drone Pilot',
      '10 Hours of Full-Day Coverage (Getting Ready to First Dance)',
      '750+ Professionally Color-Graded & Retouched Images',
      'Complimentary 2-Hour Pre-Wedding / Engagement Shoot',
      'High-Definition 4K Aerial Drone Coverage (Venue & Ceremony)',
      '12x12 Custom Handcrafted Italian Leather Heirloom Album (30 pages)',
      'Private Password-Protected Client Gallery for Family & Guests',
      'Express Sneak Peek Gallery (50+ Images) in 24 Hours',
    ],
  },
  {
    name: 'Royal Grand Luxe',
    slug: 'grand-luxe',
    tagline: 'The ultimate multi-day editorial experience for grand destination celebrations.',
    price: 7200,
    deposit: 2000,
    duration: '2 Full Days Coverage',
    photosCount: '1200+ Color-Graded High-Res Photos',
    popular: false,
    includes: [
      'Full Creative Team: 3 Master Photographers + 2 Cinematographers',
      'Unlimited Hours Coverage across 2 Event Days (Mehendi / Baraat / Walima)',
      '1200+ Master-Retouched High-Resolution Photographs',
      'Full Pre-Wedding Editorial Shoot with Stylist & Location Scouting',
      '4K Cinematic Wedding Highlight Film (3-5 mins) + Full Ceremony Reel',
      '2 Parent Heirloom Albums (10x10) + 1 Grand Couple Album (14x11)',
      'Same-Day Edit Video Reel presented at Reception Dinner',
      'VIP Express Delivery within 14 Business Days',
    ],
  },
];

const ADD_ONS_CALCULATOR = [
  { id: 'drone', name: '4K Aerial Drone Cinematography', price: 650 },
  { id: 'express', name: 'Express 48-Hour Sneak Peek Delivery', price: 400 },
  { id: 'albums', name: 'Pair of Parent Heirloom Albums (10x10)', price: 900 },
  { id: 'sameday', name: 'Same-Day Edit Video Reel Presentation', price: 850 },
  { id: 'shooter', name: 'Second Senior Lead Photographer', price: 750 },
  { id: 'prewedding', name: 'Standalone 3-Hour Sunset Pre-Wedding Session', price: 1200 },
];

export default function ServicesPage() {
  const [selectedPkgIndex, setSelectedPkgIndex] = useState(1); // Default Signature
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [downloading, setDownloading] = useState(false);

  const basePrice = PACKAGES[selectedPkgIndex].price;
  const addonsTotal = selectedAddons.reduce((sum, addId) => {
    const item = ADD_ONS_CALCULATOR.find((a) => a.id === addId);
    return sum + (item ? item.price : 0);
  }, 0);
  const estimatedTotal = basePrice + addonsTotal;

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((a) => a !== id) : [...prev, id]
    );
  };

  const handleDownloadPdf = () => {
    setDownloading(true);
    setTimeout(() => {
      setDownloading(false);
      alert('AURA Studio 2026 Price Brochure PDF has been generated and downloaded.');
    }, 1200);
  };

  return (
    <div className="pt-32 pb-24 bg-brand-dark min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs uppercase tracking-[0.25em] text-brand-gold font-medium block">
            Investment & Collections
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl text-white font-light">
            Wedding Photography Packages
          </h1>
          <p className="text-gray-400 text-sm font-light leading-relaxed">
            Transparent pricing with zero hidden fees. Every collection includes high-resolution digital rights, museum-grade color grading, and password-protected client proofing galleries.
          </p>

          <div className="pt-2">
            <button
              onClick={handleDownloadPdf}
              disabled={downloading}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-brand-charcoal border border-gray-800 text-gray-300 hover:text-brand-gold hover:border-brand-gold text-xs uppercase tracking-wider transition-all"
            >
              <Download className="w-4 h-4 text-brand-gold" />
              {downloading ? 'Generating PDF Guide...' : 'Download PDF Price Guide & Add-on Catalog'}
            </button>
          </div>
        </div>

        {/* Package Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20">
          {PACKAGES.map((pkg, idx) => (
            <div
              key={pkg.name}
              className={`rounded-3xl p-8 flex flex-col justify-between relative transition-all duration-300 ${
                pkg.popular
                  ? 'bg-gradient-to-b from-brand-charcoal via-brand-card to-black border-2 border-brand-gold shadow-2xl shadow-brand-gold/15 scale-105 z-10'
                  : 'glass-card border-gray-800'
              }`}
            >
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-brand-gold text-black text-[10px] uppercase tracking-widest font-bold flex items-center gap-1 shadow-md">
                  <Crown className="w-3.5 h-3.5" />
                  Most Requested Collection
                </div>
              )}

              <div className="space-y-6">
                <div>
                  <h3 className="font-serif text-3xl text-white font-normal">{pkg.name}</h3>
                  <p className="text-xs text-gray-400 font-light mt-1 min-h-[36px]">
                    {pkg.tagline}
                  </p>
                </div>

                <div className="py-4 border-y border-gray-800 space-y-1">
                  <div className="flex items-baseline gap-1">
                    <span className="text-xs text-gray-400 uppercase tracking-widest">USD</span>
                    <span className="font-serif text-4xl sm:text-5xl text-brand-gold font-semibold">
                      ${pkg.price.toLocaleString()}
                    </span>
                  </div>
                  <p className="text-[11px] text-gray-400">
                    Deposit required to lock date: <strong>${pkg.deposit.toLocaleString()}</strong>
                  </p>
                </div>

                <ul className="space-y-3 text-xs text-gray-300 font-light">
                  {pkg.includes.map((item, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <Check className="w-4 h-4 text-brand-gold shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-8">
                <Link
                  href={`/booking?package=${encodeURIComponent(pkg.name)}`}
                  className={`w-full py-3.5 rounded-full font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all ${
                    pkg.popular
                      ? 'bg-gradient-to-r from-brand-gold to-brand-gold-dark text-black hover:brightness-110 shadow-lg shadow-brand-gold/20'
                      : 'bg-brand-charcoal border border-gray-700 text-white hover:border-brand-gold hover:text-brand-gold'
                  }`}
                >
                  Reserve Date With {pkg.name.split(' ')[0]}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Add-On Calculator Module */}
        <div className="glass-panel p-8 sm:p-12 rounded-3xl border-brand-gold/30">
          <div className="max-w-3xl mx-auto space-y-8">
            <div className="text-center space-y-2">
              <span className="text-xs uppercase tracking-widest text-brand-gold flex items-center justify-center gap-2">
                <Calculator className="w-4 h-4" />
                Interactive Investment Calculator
              </span>
              <h2 className="font-serif text-3xl text-white font-light">
                Customize Your Photography Estimate
              </h2>
              <p className="text-xs text-gray-400 font-light">
                Select your base collection and toggle optional add-ons to preview instant estimates.
              </p>
            </div>

            {/* Base Package Selector */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {PACKAGES.map((pkg, idx) => (
                <button
                  key={pkg.name}
                  onClick={() => setSelectedPkgIndex(idx)}
                  className={`p-4 rounded-xl border text-left text-xs transition-all ${
                    selectedPkgIndex === idx
                      ? 'bg-brand-gold/10 border-brand-gold text-brand-gold font-semibold'
                      : 'bg-brand-charcoal border-gray-800 text-gray-300 hover:border-gray-700'
                  }`}
                >
                  <p className="font-serif text-base text-white">{pkg.name}</p>
                  <p className="text-brand-gold font-mono mt-1">${pkg.price.toLocaleString()}</p>
                </button>
              ))}
            </div>

            {/* Add-ons List */}
            <div className="space-y-2.5">
              <p className="text-xs uppercase tracking-wider text-gray-400 font-medium">Select Optional Add-ons:</p>
              {ADD_ONS_CALCULATOR.map((item) => {
                const checked = selectedAddons.includes(item.id);
                return (
                  <label
                    key={item.id}
                    className={`flex items-center justify-between p-3.5 rounded-xl border text-xs cursor-pointer transition-all ${
                      checked
                        ? 'bg-brand-gold/10 border-brand-gold text-brand-gold font-medium'
                        : 'bg-brand-charcoal/60 border-gray-800 text-gray-300 hover:border-gray-700'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleAddon(item.id)}
                        className="w-4 h-4 accent-brand-gold rounded"
                      />
                      <span>{item.name}</span>
                    </div>
                    <span className="font-mono text-white">+${item.price.toLocaleString()}</span>
                  </label>
                );
              })}
            </div>

            {/* Calculated Total Bar */}
            <div className="p-6 rounded-2xl bg-brand-charcoal border border-brand-gold/40 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <span className="text-xs uppercase tracking-widest text-gray-400">Estimated Total Investment</span>
                <p className="font-serif text-4xl text-brand-gold font-bold">
                  ${estimatedTotal.toLocaleString()}{' '}
                  <span className="text-xs font-sans text-gray-400 font-normal">USD</span>
                </p>
              </div>

              <Link
                href={`/booking?package=${encodeURIComponent(PACKAGES[selectedPkgIndex].name)}`}
                className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-gradient-to-r from-brand-gold to-brand-gold-dark text-black font-semibold text-xs uppercase tracking-widest hover:brightness-110 transition-all text-center"
              >
                Book Date With Selected Estimate
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
