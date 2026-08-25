'use client';

import { useState, useEffect } from 'react';
import BookingCalendar from '@/components/booking/BookingCalendar';
import BookingForm from '@/components/booking/BookingForm';
import StatusTracker from '@/components/booking/StatusTracker';
import { Calendar as CalendarIcon, ShieldCheck, Clock, Sparkles } from 'lucide-react';

export default function BookingPage() {
  const [bookedDates, setBookedDates] = useState<{ date: string; status: string }[]>([]);
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadAvailability() {
      try {
        const res = await fetch('/api/bookings/check-availability');
        const data = await res.json();
        setBookedDates(data.bookedDates || []);
      } catch (err) {
        console.error('Failed to load booked dates:', err);
      } finally {
        setLoading(false);
      }
    }
    loadAvailability();
  }, []);

  return (
    <div className="pt-32 pb-24 bg-brand-dark min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-brand-gold/10 border border-brand-gold/30 text-brand-gold text-xs uppercase tracking-[0.25em]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Real-Time Reservation Engine</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl text-white font-light">
            Book Your Wedding Date
          </h1>
          <p className="text-gray-400 text-sm font-light leading-relaxed">
            Select your preferred event date on our interactive atelier calendar below. Reserved dates are automatically locked in real-time to prevent double-booking.
          </p>
        </div>

        {/* Main Grid: Calendar + Booking Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-20">
          {/* Calendar Column */}
          <div className="lg:col-span-6 space-y-6">
            <div className="border-b border-gray-800 pb-2">
              <span className="text-xs uppercase tracking-[0.25em] text-brand-gold font-medium block">
                Step 1 of 2
              </span>
              <h2 className="font-serif text-2xl text-white font-normal">
                Check Date Availability
              </h2>
            </div>

            <BookingCalendar
              bookedDates={bookedDates}
              selectedDate={selectedDate}
              onSelectDate={(date) => setSelectedDate(date)}
            />

            <div className="glass-panel p-4 rounded-xl text-xs text-gray-400 space-y-2">
              <p className="flex items-center gap-2 font-semibold text-brand-gold">
                <ShieldCheck className="w-4 h-4" />
                Atelier Double-Booking Prevention Active
              </p>
              <p className="font-light">
                Once a client locks a date with a confirmed deposit, our engine instantly blocks the date across all 3 lead director schedules.
              </p>
            </div>
          </div>

          {/* Form Column */}
          <div className="lg:col-span-6">
            <BookingForm selectedDate={selectedDate} />
          </div>
        </div>

        {/* Booking Reference Tracker Section */}
        <div className="max-w-2xl mx-auto pt-8 border-t border-gray-800">
          <StatusTracker />
        </div>
      </div>
    </div>
  );
}
