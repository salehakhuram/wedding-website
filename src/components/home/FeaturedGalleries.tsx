'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Camera, Maximize2, ArrowRight } from 'lucide-react';
import { GalleryItem } from '@/types';
import Lightbox from '@/components/ui/Lightbox';

interface FeaturedProps {
  initialItems: GalleryItem[];
}

const CATEGORIES = ['All', 'Mehendi & Mayun', 'Baraat & Nikkah', 'Walima', 'Bridal & Couple Portraits', 'Details & Heritage'];

export default function FeaturedGalleries({ initialItems }: FeaturedProps) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const filteredItems =
    activeCategory === 'All'
      ? initialItems
      : initialItems.filter(
          (item) =>
            item.category === activeCategory ||
            item.category.includes(activeCategory) ||
            activeCategory.includes(item.category)
        );

  const handleOpenLightbox = (index: number) => {
    setCurrentIndex(index);
    setLightboxOpen(true);
  };

  return (
    <section className="py-24 bg-brand-dark relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 border-b border-gray-800 pb-8">
          <div>
            <span className="text-xs uppercase tracking-[0.25em] text-brand-gold font-medium block mb-2">
              Curated Portfolio Highlights
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl text-white font-light">
              Featured Wedding Stories
            </h2>
          </div>

          <Link
            href="/gallery"
            className="mt-4 md:mt-0 inline-flex items-center gap-2 text-xs uppercase tracking-widest text-brand-gold hover:text-white transition-colors"
          >
            View Complete Gallery ({initialItems.length} Photographs)
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Category Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 no-scrollbar">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-xs uppercase tracking-wider transition-all whitespace-nowrap ${
                activeCategory === cat
                  ? 'bg-brand-gold text-black font-semibold shadow-lg shadow-brand-gold/20'
                  : 'bg-brand-charcoal border border-gray-800 text-gray-400 hover:text-white hover:border-gray-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Photo Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, index) => (
            <div
              key={item.id}
              onClick={() => handleOpenLightbox(index)}
              className="group relative h-96 rounded-2xl overflow-hidden cursor-pointer glass-card border-gray-800/80"
            >
              <Image
                src={item.imageUrl}
                alt={item.title}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover object-center group-hover:scale-110 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-60 group-hover:opacity-85 transition-opacity duration-300" />

              <div className="absolute inset-0 p-6 flex flex-col justify-between z-10">
                <div className="flex justify-between items-start">
                  <span className="text-[10px] uppercase tracking-widest text-brand-gold bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-brand-gold/30">
                    {item.category}
                  </span>
                  <div className="w-9 h-9 rounded-full bg-black/60 backdrop-blur-md border border-white/20 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <Maximize2 className="w-4 h-4" />
                  </div>
                </div>

                <div>
                  <h3 className="font-serif text-2xl text-white font-normal group-hover:text-brand-gold transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-gray-400 mt-1 flex items-center gap-1">
                    <Camera className="w-3 h-3 text-brand-gold" />
                    {item.photographer}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Viewer Modal */}
      <Lightbox
        items={filteredItems}
        currentIndex={currentIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onNavigate={(idx) => setCurrentIndex(idx)}
      />
    </section>
  );
}
