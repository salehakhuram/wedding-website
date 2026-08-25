'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import AdminSidebar from '@/components/admin/AdminSidebar';
import { Plus, Trash2, Camera, Star, Sparkles, Tag } from 'lucide-react';
import { GalleryItem } from '@/types';

const CATEGORIES = ['Mehendi & Mayun', 'Baraat & Nikkah', 'Walima', 'Bridal & Couple Portraits', 'Details & Heritage'];

export default function AdminGalleryPage() {
  const [images, setImages] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    category: 'Baraat',
    imageUrl: '',
    aspectRatio: 'portrait',
    featured: true,
    photographer: 'AURA Lead Director',
  });

  const fetchImages = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/gallery');
      const data = await res.json();
      setImages(data.images || []);
    } catch (err) {
      console.error('Failed to fetch gallery:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchImages();
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/gallery', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setShowAddForm(false);
        setFormData({
          title: '',
          category: 'Baraat',
          imageUrl: '',
          aspectRatio: 'portrait',
          featured: true,
          photographer: 'AURA Lead Director',
        });
        fetchImages();
      }
    } catch (err) {
      console.error('Error creating gallery item:', err);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to remove this photograph from the public portfolio?')) return;
    try {
      const res = await fetch(`/api/gallery/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setImages((prev) => prev.filter((img) => img.id !== id));
      }
    } catch (err) {
      console.error('Failed to delete image:', err);
    }
  };

  return (
    <div className="min-h-screen bg-brand-dark flex">
      <AdminSidebar />

      <main className="flex-1 p-8 overflow-y-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-800 pb-6">
          <div>
            <span className="text-xs uppercase tracking-[0.25em] text-brand-gold font-medium block">
              Portfolio Content Management
            </span>
            <h1 className="font-serif text-3xl text-white font-light mt-1">
              Gallery & Portfolio Upload CMS
            </h1>
          </div>

          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="px-5 py-2.5 rounded-xl bg-brand-gold text-black font-semibold text-xs uppercase tracking-wider hover:bg-brand-gold-light transition-all flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            <span>Add New Photograph</span>
          </button>
        </div>

        {/* Add Photo Drawer Form */}
        {showAddForm && (
          <form onSubmit={handleCreate} className="glass-card p-6 rounded-2xl space-y-4 animate-fade-in border-brand-gold/40">
            <h3 className="font-serif text-xl text-white font-normal border-b border-gray-800 pb-2">
              Upload / Link New Portfolio Item
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs uppercase tracking-wider text-gray-400 mb-1 font-medium">
                  Photograph Title *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Sunset Vows in Florence"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full bg-brand-charcoal border border-gray-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-brand-gold"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-gray-400 mb-1 font-medium">
                  Category *
                </label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full bg-brand-charcoal border border-gray-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-brand-gold"
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat} className="bg-brand-dark text-white">
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-gray-400 mb-1 font-medium">
                High-Res Image URL *
              </label>
              <input
                type="url"
                required
                placeholder="https://images.unsplash.com/..."
                value={formData.imageUrl}
                onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                className="w-full bg-brand-charcoal border border-gray-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-brand-gold"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs uppercase tracking-wider text-gray-400 mb-1 font-medium">
                  Aspect Ratio
                </label>
                <select
                  value={formData.aspectRatio}
                  onChange={(e) => setFormData({ ...formData, aspectRatio: e.target.value })}
                  className="w-full bg-brand-charcoal border border-gray-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-brand-gold"
                >
                  <option value="portrait" className="bg-brand-dark text-white">Portrait (Vertical)</option>
                  <option value="landscape" className="bg-brand-dark text-white">Landscape (Horizontal)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-gray-400 mb-1 font-medium">
                  Photographer Credit
                </label>
                <input
                  type="text"
                  value={formData.photographer}
                  onChange={(e) => setFormData({ ...formData, photographer: e.target.value })}
                  className="w-full bg-brand-charcoal border border-gray-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-brand-gold"
                />
              </div>

              <div className="flex items-center pt-6">
                <label className="flex items-center gap-2 text-xs text-gray-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.featured}
                    onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                    className="w-4 h-4 accent-brand-gold rounded"
                  />
                  <span>Feature on Homepage Highlight</span>
                </label>
              </div>
            </div>

            <button
              type="submit"
              className="px-6 py-2.5 rounded-full bg-brand-gold text-black font-semibold text-xs uppercase tracking-widest hover:bg-brand-gold-light transition-all"
            >
              Save & Publish Photograph
            </button>
          </form>
        )}

        {/* Photos Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((img) => (
            <div key={img.id} className="glass-card rounded-2xl overflow-hidden group space-y-3 p-4">
              <div className="relative h-64 w-full rounded-xl overflow-hidden">
                <Image
                  src={img.imageUrl}
                  alt={img.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <button
                  onClick={() => handleDelete(img.id)}
                  className="absolute top-3 right-3 p-2 rounded-lg bg-black/70 backdrop-blur-md text-rose-400 hover:text-white hover:bg-rose-950 transition-colors"
                  title="Delete image"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] uppercase tracking-widest text-brand-gold font-semibold">
                    {img.category}
                  </span>
                  {img.featured && (
                    <span className="text-[10px] uppercase tracking-widest text-amber-400 flex items-center gap-1">
                      <Star className="w-3 h-3 fill-amber-400" />
                      Featured
                    </span>
                  )}
                </div>
                <h4 className="font-serif text-lg text-white font-normal">{img.title}</h4>
                <p className="text-xs text-gray-400 flex items-center gap-1 mt-0.5">
                  <Camera className="w-3 h-3 text-brand-gold" />
                  {img.photographer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
