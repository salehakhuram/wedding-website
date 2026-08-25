'use client';

import { useState } from 'react';
import { CheckCircle2, AlertCircle, Sparkles, Send, Lock } from 'lucide-react';

interface BookingFormProps {
  selectedDate: string;
}

const EVENT_TYPES = [
  'Baraat & Full Wedding Ceremony',
  'Walima Reception',
  'Mehendi & Sangeet',
  'Pre-Wedding Sunset Session',
  'Bridal Couture & Portraits',
  'Engagement Ceremony',
  'Multi-Day Destination Wedding',
];

const PACKAGES = [
  { name: 'Essential Collection ($2,800)', val: 'Essential Collection' },
  { name: 'Signature Collection ($4,500)', val: 'Signature Collection' },
  { name: 'Royal Grand Luxe ($7,200)', val: 'Royal Grand Luxe' },
];

const ADD_ONS = [
  '4K Aerial Drone Coverage ($650)',
  'Express 48-Hour Sneak Peek Delivery ($400)',
  'Parent Heirloom Album Pair ($900)',
  'Same-Day Edit Video Reel ($850)',
  'Second Lead Senior Photographer ($750)',
];

export default function BookingForm({ selectedDate }: BookingFormProps) {
  const [formData, setFormData] = useState({
    clientName: '',
    clientEmail: '',
    clientPhone: '',
    eventType: EVENT_TYPES[0],
    packageName: PACKAGES[1].val,
    location: '',
    budgetRange: '$4,000 - $6,000',
    message: '',
    honeypot: '', // bot honeypot field
  });

  const [selectedAddOns, setSelectedAddOns] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [successResult, setSuccessResult] = useState<{ bookingRef: string } | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const toggleAddOn = (addon: string) => {
    setSelectedAddOns((prev) =>
      prev.includes(addon) ? prev.filter((a) => a !== addon) : [...prev, addon]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!selectedDate) {
      setErrorMessage('Please select an available event date on the calendar above first.');
      return;
    }

    setLoading(true);

    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          eventDate: selectedDate,
          addOns: selectedAddOns,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setErrorMessage(data.error || 'Failed to submit booking request.');
      } else {
        setSuccessResult({ bookingRef: data.bookingRef });
      }
    } catch (err) {
      setErrorMessage('An unexpected network error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (successResult) {
    return (
      <div className="glass-card p-8 sm:p-12 rounded-2xl text-center space-y-6 animate-fade-in border-brand-gold/40">
        <div className="w-16 h-16 rounded-full bg-brand-gold/10 border border-brand-gold flex items-center justify-center mx-auto text-brand-gold">
          <CheckCircle2 className="w-10 h-10" />
        </div>

        <h3 className="font-serif text-3xl text-white font-normal">
          Booking Request Received!
        </h3>

        <div className="bg-brand-charcoal p-6 rounded-xl border border-gray-800 max-w-md mx-auto space-y-2">
          <p className="text-xs uppercase tracking-widest text-gray-400">Your Booking Reference</p>
          <p className="font-mono text-3xl font-bold text-brand-gold tracking-wider">
            {successResult.bookingRef}
          </p>
          <p className="text-xs text-gray-400 pt-2">
            A confirmation email has been sent to <strong>{formData.clientEmail}</strong>.
          </p>
        </div>

        <p className="text-sm text-gray-300 max-w-lg mx-auto font-light leading-relaxed">
          Our Senior Creative Director will review your date reservation (<strong>{selectedDate}</strong>) and event specifics within 24 hours. We will email your contract and deposit breakdown shortly.
        </p>

        <button
          onClick={() => {
            setSuccessResult(null);
            setFormData({
              clientName: '',
              clientEmail: '',
              clientPhone: '',
              eventType: EVENT_TYPES[0],
              packageName: PACKAGES[1].val,
              location: '',
              budgetRange: '$4,000 - $6,000',
              message: '',
              honeypot: '',
            });
          }}
          className="px-6 py-2.5 rounded-full bg-brand-charcoal border border-gray-700 text-xs text-gray-300 hover:text-white uppercase tracking-wider transition-colors"
        >
          Submit Another Booking
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="glass-card p-6 sm:p-10 rounded-2xl space-y-6">
      <div className="border-b border-gray-800 pb-4">
        <span className="text-xs uppercase tracking-[0.25em] text-brand-gold font-medium block mb-1">
          Step 2 of 2
        </span>
        <h3 className="font-serif text-2xl text-white font-normal">
          Event Details & Package Selection
        </h3>
      </div>

      {errorMessage && (
        <div className="p-4 rounded-xl bg-rose-950/60 border border-rose-800 text-rose-300 text-xs flex items-center gap-3">
          <AlertCircle className="w-5 h-5 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Hidden Bot Honeypot */}
      <input
        type="text"
        name="honeypot"
        value={formData.honeypot}
        onChange={(e) => setFormData({ ...formData, honeypot: e.target.value })}
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
      />

      {/* Date Indicator */}
      <div className="p-3.5 rounded-xl bg-brand-charcoal border border-gray-800 flex items-center justify-between text-xs">
        <span className="text-gray-400">Selected Event Date:</span>
        <span className="font-semibold text-brand-gold font-mono text-sm">
          {selectedDate || 'Please click a date on the calendar above'}
        </span>
      </div>

      {/* Name, Email, Phone */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs uppercase tracking-wider text-gray-400 mb-1.5 font-medium">
            Full Name *
          </label>
          <input
            type="text"
            required
            placeholder="e.g. Zara Alvi"
            value={formData.clientName}
            onChange={(e) => setFormData({ ...formData, clientName: e.target.value })}
            className="w-full bg-brand-charcoal border border-gray-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-brand-gold"
          />
        </div>

        <div>
          <label className="block text-xs uppercase tracking-wider text-gray-400 mb-1.5 font-medium">
            Email Address *
          </label>
          <input
            type="email"
            required
            placeholder="zara@example.com"
            value={formData.clientEmail}
            onChange={(e) => setFormData({ ...formData, clientEmail: e.target.value })}
            className="w-full bg-brand-charcoal border border-gray-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-brand-gold"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs uppercase tracking-wider text-gray-400 mb-1.5 font-medium">
            Phone / WhatsApp *
          </label>
          <input
            type="tel"
            required
            placeholder="+1 (555) 000-0000"
            value={formData.clientPhone}
            onChange={(e) => setFormData({ ...formData, clientPhone: e.target.value })}
            className="w-full bg-brand-charcoal border border-gray-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-brand-gold"
          />
        </div>

        <div>
          <label className="block text-xs uppercase tracking-wider text-gray-400 mb-1.5 font-medium">
            Event Venue / City *
          </label>
          <input
            type="text"
            required
            placeholder="e.g. Ritz-Carlton, New York / Villa D'Este"
            value={formData.location}
            onChange={(e) => setFormData({ ...formData, location: e.target.value })}
            className="w-full bg-brand-charcoal border border-gray-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-brand-gold"
          />
        </div>
      </div>

      {/* Event Type & Package */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs uppercase tracking-wider text-gray-400 mb-1.5 font-medium">
            Event Type *
          </label>
          <select
            value={formData.eventType}
            onChange={(e) => setFormData({ ...formData, eventType: e.target.value })}
            className="w-full bg-brand-charcoal border border-gray-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-brand-gold"
          >
            {EVENT_TYPES.map((type) => (
              <option key={type} value={type} className="bg-brand-dark text-white">
                {type}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs uppercase tracking-wider text-gray-400 mb-1.5 font-medium">
            Photography Collection *
          </label>
          <select
            value={formData.packageName}
            onChange={(e) => setFormData({ ...formData, packageName: e.target.value })}
            className="w-full bg-brand-charcoal border border-gray-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-brand-gold"
          >
            {PACKAGES.map((pkg) => (
              <option key={pkg.val} value={pkg.val} className="bg-brand-dark text-white">
                {pkg.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Add-ons Checklist */}
      <div>
        <label className="block text-xs uppercase tracking-wider text-gray-400 mb-2 font-medium">
          Optional Luxury Enhancements
        </label>
        <div className="space-y-2">
          {ADD_ONS.map((addon) => {
            const checked = selectedAddOns.includes(addon);
            return (
              <label
                key={addon}
                className={`flex items-center justify-between p-3 rounded-xl border text-xs cursor-pointer transition-all ${
                  checked
                    ? 'bg-brand-gold/10 border-brand-gold text-brand-gold font-medium'
                    : 'bg-brand-charcoal/50 border-gray-800 text-gray-300 hover:border-gray-700'
                }`}
              >
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggleAddOn(addon)}
                    className="w-4 h-4 accent-brand-gold rounded"
                  />
                  <span>{addon}</span>
                </div>
                <Sparkles className="w-3.5 h-3.5 opacity-60" />
              </label>
            );
          })}
        </div>
      </div>

      {/* Message */}
      <div>
        <label className="block text-xs uppercase tracking-wider text-gray-400 mb-1.5 font-medium">
          Wedding Vision & Special Notes
        </label>
        <textarea
          rows={3}
          placeholder="Tell us about your wedding theme, schedule, or specific heirloom expectations..."
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          className="w-full bg-brand-charcoal border border-gray-800 rounded-xl p-4 text-sm text-white focus:outline-none focus:border-brand-gold"
        />
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={loading}
        className="w-full py-4 rounded-full bg-gradient-to-r from-brand-gold to-brand-gold-dark text-black font-semibold text-xs uppercase tracking-[0.2em] shadow-xl hover:brightness-110 transition-all flex items-center justify-center gap-2"
      >
        {loading ? (
          <span>Checking Availability & Reserving...</span>
        ) : (
          <>
            <Send className="w-4 h-4" />
            <span>Submit Booking Request</span>
          </>
        )}
      </button>
    </form>
  );
}
