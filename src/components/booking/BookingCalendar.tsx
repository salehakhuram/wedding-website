'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, CheckCircle, AlertTriangle } from 'lucide-react';

interface BookedDate {
  date: string; // YYYY-MM-DD
  status: string;
  eventType?: string;
}

interface CalendarProps {
  bookedDates: BookedDate[];
  selectedDate: string;
  onSelectDate: (date: string) => void;
}

export default function BookingCalendar({ bookedDates, selectedDate, onSelectDate }: CalendarProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date(2026, 8, 1)); // Default Sept 2026

  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  // Calculate days in month
  const firstDayIndex = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const prevMonth = () => {
    setCurrentMonth(new Date(year, month - 1, 1));
  };

  const nextMonth = () => {
    setCurrentMonth(new Date(year, month + 1, 1));
  };

  const formatDateStr = (dayNum: number): string => {
    const mStr = String(month + 1).padStart(2, '0');
    const dStr = String(dayNum).padStart(2, '0');
    return `${year}-${mStr}-${dStr}`;
  };

  const isBooked = (dateStr: string): boolean => {
    return bookedDates.some((b) => b.date === dateStr);
  };

  return (
    <div className="glass-card p-6 sm:p-8 rounded-2xl space-y-6">
      {/* Calendar Top Control */}
      <div className="flex items-center justify-between border-b border-gray-800 pb-4">
        <div className="flex items-center gap-2">
          <CalendarIcon className="w-5 h-5 text-brand-gold" />
          <h3 className="font-serif text-2xl text-white font-normal">
            {monthNames[month]} {year}
          </h3>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={prevMonth}
            className="p-2 rounded-lg bg-brand-charcoal border border-gray-800 text-gray-300 hover:text-white hover:border-brand-gold transition-colors"
            aria-label="Previous Month"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={nextMonth}
            className="p-2 rounded-lg bg-brand-charcoal border border-gray-800 text-gray-300 hover:text-white hover:border-brand-gold transition-colors"
            aria-label="Next Month"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap items-center gap-4 text-xs text-gray-400 font-light">
        <span className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-full bg-emerald-500/20 border border-emerald-500" />
          Available Date
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-full bg-rose-500/20 border border-rose-500" />
          Reserved / Booked Date
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-full bg-brand-gold" />
          Selected Date
        </span>
      </div>

      {/* Weekday Grid */}
      <div className="grid grid-cols-7 gap-1 text-center text-xs font-semibold uppercase tracking-widest text-gray-500 py-2 border-b border-gray-800">
        <span>Sun</span>
        <span>Mon</span>
        <span>Tue</span>
        <span>Wed</span>
        <span>Thu</span>
        <span>Fri</span>
        <span>Sat</span>
      </div>

      {/* Day Cells */}
      <div className="grid grid-cols-7 gap-2 text-sm">
        {/* Empty slots before first day of month */}
        {[...Array(firstDayIndex)].map((_, i) => (
          <div key={`empty-${i}`} className="h-10 sm:h-12" />
        ))}

        {/* Days of current month */}
        {[...Array(daysInMonth)].map((_, idx) => {
          const dayNum = idx + 1;
          const dateStr = formatDateStr(dayNum);
          const booked = isBooked(dateStr);
          const selected = selectedDate === dateStr;

          return (
            <button
              key={dateStr}
              type="button"
              disabled={booked}
              onClick={() => onSelectDate(dateStr)}
              className={`h-10 sm:h-12 rounded-xl flex flex-col items-center justify-center font-medium transition-all relative group ${
                selected
                  ? 'bg-brand-gold text-black font-bold shadow-lg shadow-brand-gold/30 scale-105 z-10'
                  : booked
                  ? 'bg-rose-950/40 border border-rose-800/40 text-rose-400 cursor-not-allowed opacity-75'
                  : 'bg-brand-charcoal/80 border border-gray-800 text-gray-200 hover:border-brand-gold hover:text-white hover:scale-105'
              }`}
            >
              <span>{dayNum}</span>

              {/* Status Indicator Dots */}
              {booked && (
                <span className="absolute bottom-1 w-1.5 h-1.5 rounded-full bg-rose-500" />
              )}
              {selected && !booked && (
                <span className="absolute bottom-1 w-1.5 h-1.5 rounded-full bg-black" />
              )}
            </button>
          );
        })}
      </div>

      {selectedDate && (
        <div className="p-4 rounded-xl bg-brand-gold/10 border border-brand-gold/30 text-brand-gold text-xs flex items-center justify-between">
          <span className="flex items-center gap-2">
            <CheckCircle className="w-4 h-4" />
            Selected Date: <strong>{selectedDate}</strong>
          </span>
          <span className="uppercase tracking-wider font-semibold">Available for Lock</span>
        </div>
      )}
    </div>
  );
}
