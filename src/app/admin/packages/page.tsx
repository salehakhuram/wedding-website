'use client';

import { useState, useEffect } from 'react';
import AdminSidebar from '@/components/admin/AdminSidebar';
import { DollarSign, Save, Crown, CheckCircle2 } from 'lucide-react';
import { PackageData } from '@/types';

export default function AdminPackagesPage() {
  const [packages, setPackages] = useState<PackageData[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);

  const fetchPackages = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/packages');
      const data = await res.json();
      setPackages(data.packages || []);
    } catch (err) {
      console.error('Failed to fetch packages:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPackages();
  }, []);

  const handleUpdate = async (pkg: PackageData) => {
    try {
      const res = await fetch('/api/packages', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(pkg),
      });
      if (res.ok) {
        setEditingId(null);
        fetchPackages();
      }
    } catch (err) {
      console.error('Failed to update package:', err);
    }
  };

  return (
    <div className="min-h-screen bg-brand-dark flex">
      <AdminSidebar />

      <main className="flex-1 p-8 overflow-y-auto space-y-8">
        {/* Header */}
        <div className="border-b border-gray-800 pb-6">
          <span className="text-xs uppercase tracking-[0.25em] text-brand-gold font-medium block">
            Pricing CMS
          </span>
          <h1 className="font-serif text-3xl text-white font-light mt-1">
            Manage Wedding Packages & Pricing
          </h1>
        </div>

        <div className="grid grid-cols-1 gap-6">
          {packages.map((pkg) => {
            const isEditing = editingId === pkg.id;
            return (
              <div key={pkg.id} className="glass-card p-6 rounded-2xl space-y-4 border-gray-800">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-800 pb-4">
                  <div>
                    <h3 className="font-serif text-2xl text-white font-normal">{pkg.name}</h3>
                    <p className="text-xs text-gray-400 font-light">{pkg.tagline}</p>
                  </div>

                  <div className="flex items-center gap-3">
                    {isEditing ? (
                      <button
                        onClick={() => handleUpdate(pkg)}
                        className="px-4 py-2 rounded-xl bg-emerald-500 text-black font-semibold text-xs uppercase tracking-wider flex items-center gap-1.5"
                      >
                        <Save className="w-4 h-4" />
                        <span>Save Changes</span>
                      </button>
                    ) : (
                      <button
                        onClick={() => setEditingId(pkg.id)}
                        className="px-4 py-2 rounded-xl bg-brand-charcoal border border-gray-700 text-gray-300 hover:text-white text-xs uppercase tracking-wider"
                      >
                        Edit Pricing & Specs
                      </button>
                    )}
                  </div>
                </div>

                {isEditing ? (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                    <div>
                      <label className="block text-gray-400 mb-1 font-medium uppercase tracking-wider">Package Price ($)</label>
                      <input
                        type="number"
                        value={pkg.price}
                        onChange={(e) =>
                          setPackages((prev) =>
                            prev.map((p) => (p.id === pkg.id ? { ...p, price: parseFloat(e.target.value) } : p))
                          )
                        }
                        className="w-full bg-brand-charcoal border border-gray-800 rounded-xl px-4 py-2.5 text-white"
                      />
                    </div>

                    <div>
                      <label className="block text-gray-400 mb-1 font-medium uppercase tracking-wider">Deposit ($)</label>
                      <input
                        type="number"
                        value={pkg.deposit}
                        onChange={(e) =>
                          setPackages((prev) =>
                            prev.map((p) => (p.id === pkg.id ? { ...p, deposit: parseFloat(e.target.value) } : p))
                          )
                        }
                        className="w-full bg-brand-charcoal border border-gray-800 rounded-xl px-4 py-2.5 text-white"
                      />
                    </div>

                    <div>
                      <label className="block text-gray-400 mb-1 font-medium uppercase tracking-wider">Tagline</label>
                      <input
                        type="text"
                        value={pkg.tagline}
                        onChange={(e) =>
                          setPackages((prev) =>
                            prev.map((p) => (p.id === pkg.id ? { ...p, tagline: e.target.value } : p))
                          )
                        }
                        className="w-full bg-brand-charcoal border border-gray-800 rounded-xl px-4 py-2.5 text-white"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center gap-6 text-xs text-gray-300 font-light">
                    <span className="font-serif text-2xl text-brand-gold font-bold">
                      ${pkg.price.toLocaleString()}
                    </span>
                    <span>Deposit: ${pkg.deposit.toLocaleString()}</span>
                    <span>Duration: {pkg.duration}</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}
