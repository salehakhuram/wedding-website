'use client';

import { useState } from 'react';
import { Search, Clock, CheckCircle2, XCircle, Calendar, User, Package, MapPin } from 'lucide-react';
import { BookingData } from '@/types';

export default function StatusTracker() {
  const [refInput, setRefInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [booking, setBooking] = useState<BookingData | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!refInput.trim()) return;

    setLoading(true);
    setError(null);
    setBooking(null);

    try {
      const res = await fetch(`/api/bookings/check-availability?ref=${encodeURIComponent(refInput.trim())}`);
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Booking reference not found.');
      } else {
        setBooking(data.booking);
      }
    } catch (err) {
      setError('Network error while looking up booking.');
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status?: string) => {
    switch (status) {
      case 'CONFIRMED':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-700 text-emerald-300 text-xs font-semibold uppercase tracking-wider">
            <CheckCircle2 className="w-3.5 h-3.5" />
            Date Reserved & Confirmed
          </span>
        );
      case 'COMPLETED':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-950/80 border border-blue-700 text-blue-300 text-xs font-semibold uppercase tracking-wider">
            <CheckCircle2 className="w-3.5 h-3.5" />
            Gallery Delivered & Completed
          </span>
        );
      case 'CANCELLED':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-950/80 border border-rose-700 text-rose-300 text-xs font-semibold uppercase tracking-wider">
            <XCircle className="w-3.5 h-3.5" />
            Cancelled
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-950/80 border border-amber-700 text-amber-300 text-xs font-semibold uppercase tracking-wider">
            <Clock className="w-3.5 h-3.5" />
            Under Atelier Review (Pending)
          </span>
        );
    }
  };

  return (
    <div className="glass-card p-6 sm:p-8 rounded-2xl space-y-6">
      <div>
        <h3 className="font-serif text-2xl text-white font-normal mb-1">
          Track Your Booking Status
        </h3>
        <p className="text-xs text-gray-400 font-light">
          Enter your 8-character booking reference code (e.g. <strong>AUR-8921</strong>) to view date status.
        </p>
      </div>

      <form onSubmit={handleSearch} className="flex gap-2">
        <input
          type="text"
          placeholder="AUR-8921"
          value={refInput}
          onChange={(e) => setRefInput(e.target.value.toUpperCase())}
          className="flex-1 bg-brand-charcoal border border-gray-800 rounded-xl px-4 py-2.5 text-sm text-white font-mono placeholder-gray-600 focus:outline-none focus:border-brand-gold uppercase"
        />
        <button
          type="submit"
          disabled={loading}
          className="px-5 py-2.5 rounded-xl bg-brand-gold text-black font-semibold text-xs uppercase tracking-wider hover:bg-brand-gold-light transition-colors flex items-center gap-1.5"
        >
          <Search className="w-4 h-4" />
          <span>Search</span>
        </button>
      </form>

      {error && <p className="text-xs text-rose-400 font-light">{error}</p>}

      {booking && (
        <div className="p-6 rounded-xl bg-brand-charcoal border border-gray-800 space-y-4 animate-fade-in">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-gray-800 pb-4">
            <div>
              <span className="text-[10px] text-gray-400 uppercase tracking-widest font-mono">Reference</span>
              <p className="font-mono text-xl font-bold text-brand-gold">{booking.bookingRef}</p>
            </div>
            <div>{getStatusBadge(booking.status)}</div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="flex items-center gap-2 text-gray-300">
              <User className="w-4 h-4 text-brand-gold shrink-0" />
              <span>Client: <strong>{booking.clientName}</strong></span>
            </div>

            <div className="flex items-center gap-2 text-gray-300">
              <Calendar className="w-4 h-4 text-brand-gold shrink-0" />
              <span>Event Date: <strong>{booking.eventDate}</strong></span>
            </div>

            <div className="flex items-center gap-2 text-gray-300">
              <Package className="w-4 h-4 text-brand-gold shrink-0" />
              <span>Package: <strong>{booking.packageName}</strong></span>
            </div>

            <div className="flex items-center gap-2 text-gray-300">
              <MapPin className="w-4 h-4 text-brand-gold shrink-0" />
              <span>Location: <strong>{booking.location}</strong></span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
