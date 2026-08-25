'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Lock, ArrowRight, ShieldCheck, Heart, Download } from 'lucide-react';
import Lightbox from '@/components/ui/Lightbox';

interface ClientGalleryData {
  id: string;
  clientName: string;
  coupleNames: string;
  eventDate: string;
  photos: {
    id: string;
    imageUrl: string;
    title: string;
    isFavorite: boolean;
  }[];
}

import Logo from '@/components/ui/Logo';

export default function ClientLoginPage() {
  const [passcode, setPasscode] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [galleryData, setGalleryData] = useState<ClientGalleryData | null>(null);

  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    if (!passcode.trim()) return;

    setLoading(true);
    try {
      const res = await fetch('/api/client-gallery', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode }),
      });

      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || 'Invalid passcode.');
      } else {
        setGalleryData(data.gallery);
      }
    } catch (err) {
      setErrorMsg('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadAll = () => {
    alert(`Downloading full-resolution ZIP gallery for ${galleryData?.coupleNames}...`);
  };

  if (galleryData) {
    const formattedItems = galleryData.photos.map((p) => ({
      id: p.id,
      title: p.title,
      category: 'Private Client Proof',
      imageUrl: p.imageUrl,
      aspectRatio: 'portrait',
      featured: p.isFavorite,
      photographer: 'AURA Director Team',
    }));

    return (
      <div className="pt-32 pb-24 bg-brand-dark min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Couple Header */}
          <div className="glass-panel p-8 sm:p-12 rounded-3xl border-brand-gold/40 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center md:text-left">
              <span className="text-xs uppercase tracking-widest text-brand-gold flex items-center justify-center md:justify-start gap-2">
                <Heart className="w-4 h-4 fill-brand-gold" />
                Private Proofing Vault
              </span>
              <h1 className="font-serif text-4xl sm:text-5xl text-white font-light">
                {galleryData.coupleNames}
              </h1>
              <p className="text-xs text-gray-400 font-mono">
                Event Date: {galleryData.eventDate} • {galleryData.photos.length} High-Resolution Files
              </p>
            </div>

            <button
              onClick={handleDownloadAll}
              className="px-8 py-3.5 rounded-full bg-gradient-to-r from-brand-gold to-brand-gold-dark text-black font-semibold text-xs uppercase tracking-widest hover:brightness-110 transition-all flex items-center gap-2"
            >
              <Download className="w-4 h-4" />
              Download All Original 4K Photos (.ZIP)
            </button>
          </div>

          {/* Photos Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryData.photos.map((photo, index) => (
              <div
                key={photo.id}
                onClick={() => {
                  setLightboxIndex(index);
                  setLightboxOpen(true);
                }}
                className="group relative h-80 rounded-2xl overflow-hidden cursor-pointer glass-card"
              >
                <Image
                  src={photo.imageUrl}
                  alt={photo.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-4 flex items-end">
                  <span className="text-xs text-white font-serif">{photo.title}</span>
                </div>
              </div>
            ))}
          </div>

          <Lightbox
            items={formattedItems}
            currentIndex={lightboxIndex}
            isOpen={lightboxOpen}
            onClose={() => setLightboxOpen(false)}
            onNavigate={(idx) => setLightboxIndex(idx)}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-24 bg-brand-dark min-h-screen flex items-center justify-center">
      <div className="max-w-md w-full mx-auto px-4">
        <div className="glass-card p-8 sm:p-10 rounded-3xl space-y-6 text-center border-brand-gold/30 flex flex-col items-center">
          <Logo size="lg" />
          <div>
            <h1 className="font-serif text-2xl text-white font-normal mt-2">Client Proofing Vault</h1>
            <p className="text-xs text-gray-400 font-light mt-1">
              Enter your unique wedding passcode (e.g. <strong>AUR-2026-LOVE</strong>) to unlock your gallery.
            </p>
          </div>

          {errorMsg && (
            <div className="p-3.5 rounded-xl bg-rose-950/60 border border-rose-800 text-rose-300 text-xs">
              {errorMsg}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <input
              type="text"
              required
              placeholder="e.g. AUR-2026-LOVE"
              value={passcode}
              onChange={(e) => setPasscode(e.target.value.toUpperCase())}
              className="w-full bg-brand-charcoal border border-gray-800 rounded-xl px-4 py-3.5 text-center font-mono text-base tracking-widest text-brand-gold uppercase focus:outline-none focus:border-brand-gold"
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full px-6 py-3.5 rounded-full bg-gradient-to-r from-brand-gold to-brand-gold-dark text-black font-semibold text-xs uppercase tracking-wider shadow-xl hover:brightness-110 transition-all flex items-center justify-center gap-2 whitespace-nowrap"
            >
              {loading ? (
                <span>Verifying Passcode...</span>
              ) : (
                <>
                  <span>Unlock Private Gallery</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          <p className="text-[11px] text-gray-500 font-light flex items-center justify-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-brand-gold" />
            256-Bit Password Encryption Enabled
          </p>
        </div>
      </div>
    </div>
  );
}
