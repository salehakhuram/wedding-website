'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Camera, Maximize2, Tag, Filter } from 'lucide-react';
import { GalleryItem } from '@/types';
import Lightbox from '@/components/ui/Lightbox';
import { Skeleton } from '@/components/ui/Skeleton';

import { DEFAULT_GALLERY_IMAGES } from '@/lib/default-gallery';

const CATEGORIES = ['All', 'Mehendi & Mayun', 'Baraat & Nikkah', 'Walima', 'Bridal & Couple Portraits', 'Details & Heritage'];

export default function GalleryPage() {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [activeCategory, setActiveCategory] = useState('All');
  const [loading, setLoading] = useState(true);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    async function fetchGallery() {
      setLoading(true);
      try {
        const url = activeCategory === 'All' ? '/api/gallery' : `/api/gallery?category=${encodeURIComponent(activeCategory)}`;
        const res = await fetch(url, { cache: 'no-store' });
        const data = await res.json();
        let fetchedImages = data.images || [];

        // Double fallback for client-side rendering
        if (!fetchedImages || fetchedImages.length === 0) {
          fetchedImages = DEFAULT_GALLERY_IMAGES.filter((img) => {
            if (activeCategory && activeCategory !== 'All') {
              return (
                img.category === activeCategory ||
                img.category.includes(activeCategory) ||
                activeCategory.includes(img.category)
              );
            }
            return true;
          });
        }
        setItems(fetchedImages);
      } catch (err) {
        console.error('Failed to fetch gallery:', err);
        const fallback = DEFAULT_GALLERY_IMAGES.filter((img) => {
          if (activeCategory && activeCategory !== 'All') {
            return (
              img.category === activeCategory ||
              img.category.includes(activeCategory) ||
              activeCategory.includes(img.category)
            );
          }
          return true;
        });
        setItems(fallback);
      } finally {
        setLoading(false);
      }
    }
    fetchGallery();
  }, [activeCategory]);

  const handleOpenLightbox = (idx: number) => {
    setCurrentIndex(idx);
    setLightboxOpen(true);
  };

  return (
    <div className="pt-32 pb-24 bg-brand-dark min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <span className="text-xs uppercase tracking-[0.25em] text-brand-gold font-medium block">
            Fine Art Archives
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl text-white font-light">
            Portfolio & Lightbox Gallery
          </h1>
          <p className="text-gray-400 text-sm font-light leading-relaxed">
            Immerse yourself in our curated wedding collections. Click any photograph to expand in high-definition lightbox mode with full photographer notes.
          </p>
        </div>

        {/* Category Filter Bar */}
        <div className="flex items-center justify-center gap-2 flex-wrap mb-12">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-xs uppercase tracking-wider transition-all ${
                activeCategory === cat
                  ? 'bg-brand-gold text-black font-semibold shadow-lg shadow-brand-gold/20 scale-105'
                  : 'bg-brand-charcoal border border-gray-800 text-gray-400 hover:text-white hover:border-gray-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid Masonry Display */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <Skeleton key={i} className="h-96 w-full" />
            ))}
          </div>
        ) : items.length === 0 ? (
          <div className="text-center py-20 bg-brand-charcoal rounded-2xl border border-gray-800 space-y-3">
            <Camera className="w-10 h-10 text-brand-gold mx-auto opacity-50" />
            <h3 className="text-lg text-white font-serif">No Photographs Found</h3>
            <p className="text-xs text-gray-400">Try selecting another gallery category.</p>
          </div>
        ) : (
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            {items.map((item, idx) => (
              <div
                key={item.id}
                onClick={() => handleOpenLightbox(idx)}
                className="group relative rounded-2xl overflow-hidden cursor-pointer glass-card break-inside-avoid border-gray-800/80"
              >
                <Image
                  src={item.imageUrl}
                  alt={item.title}
                  width={800}
                  height={ item.aspectRatio === 'landscape' ? 600 : 1000 }
                  className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-6 z-10">
                  <div className="flex justify-between items-start">
                    <span className="text-[10px] uppercase tracking-widest text-brand-gold bg-black/70 backdrop-blur-md px-3 py-1 rounded-full border border-brand-gold/30">
                      {item.category}
                    </span>
                    <div className="w-9 h-9 rounded-full bg-black/70 backdrop-blur-md border border-white/30 flex items-center justify-center text-white">
                      <Maximize2 className="w-4 h-4" />
                    </div>
                  </div>

                  <div>
                    <h3 className="font-serif text-xl text-white font-normal group-hover:text-brand-gold transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs text-gray-300 mt-1 flex items-center gap-1">
                      <Camera className="w-3 h-3 text-brand-gold" />
                      {item.photographer}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      <Lightbox
        items={items}
        currentIndex={currentIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onNavigate={(idx) => setCurrentIndex(idx)}
      />
    </div>
  );
}
