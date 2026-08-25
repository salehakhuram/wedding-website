'use client';

import { useState } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const REVIEWS = [
  {
    id: 1,
    couple: 'Zara & Hamza Alvi',
    location: 'Lake Como, Italy',
    date: 'September 2025',
    quote: 'Booking AURA Studio was single-handedly the best decision of our entire wedding planning process. Their calm presence, high-fashion artistic direction, and ability to capture candid emotion blew us away.',
    package: 'Signature Collection',
    stars: 5,
  },
  {
    id: 2,
    couple: 'Ayesha & Daniyal Malik',
    location: 'Islamabad & Lahore',
    date: 'November 2025',
    quote: 'The team handled our 3-day multi-event Baraat & Walima effortlessly. The color grading on our bridal portraits looks straight out of Vogue Weddings. We get tears every time we turn the pages of our leather heirloom album.',
    package: 'Royal Grand Luxe',
    stars: 5,
  },
  {
    id: 3,
    couple: 'Sophia & Marcus Vance',
    location: 'Ritz-Carlton, New York',
    date: 'June 2025',
    quote: 'From our sunset pre-wedding shoot to our midnight sparkler send-off, Julian and his team delivered unmatched professionalism. We received our 50-image sneak peek gallery within 24 hours!',
    package: 'Signature Collection',
    stars: 5,
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((prevIdx) => (prevIdx === 0 ? REVIEWS.length - 1 : prevIdx - 1));
  const next = () => setCurrent((prevIdx) => (prevIdx === REVIEWS.length - 1 ? 0 : prevIdx + 1));

  const review = REVIEWS[current];

  return (
    <section className="py-24 bg-brand-charcoal relative border-b border-gray-800">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        {/* Quote Icon */}
        <div className="w-16 h-16 rounded-full bg-brand-dark border border-brand-gold/30 flex items-center justify-center mx-auto mb-8 text-brand-gold shadow-xl">
          <Quote className="w-8 h-8 opacity-80" />
        </div>

        {/* Stars */}
        <div className="flex items-center justify-center gap-1 mb-6">
          {[...Array(review.stars)].map((_, i) => (
            <Star key={i} className="w-5 h-5 fill-brand-gold text-brand-gold" />
          ))}
        </div>

        {/* Review Quote */}
        <blockquote className="font-serif text-2xl sm:text-4xl text-white font-light leading-relaxed italic mb-8 min-h-[140px] flex items-center justify-center">
          &ldquo;{review.quote}&rdquo;
        </blockquote>

        {/* Client Metadata */}
        <div className="space-y-1">
          <h4 className="text-lg font-semibold text-brand-gold font-sans tracking-wide">
            {review.couple}
          </h4>
          <p className="text-xs uppercase tracking-widest text-gray-400 font-light">
            {review.location} • {review.date}
          </p>
          <p className="text-[10px] uppercase tracking-widest text-brand-gold/70 pt-1">
            Booked: {review.package}
          </p>
        </div>

        {/* Slider Navigation Buttons */}
        <div className="flex items-center justify-center gap-4 mt-10">
          <button
            onClick={prev}
            className="w-10 h-10 rounded-full bg-brand-dark border border-gray-700 flex items-center justify-center text-gray-400 hover:text-white hover:border-brand-gold transition-colors focus:outline-none"
            aria-label="Previous Review"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2">
            {REVIEWS.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrent(idx)}
                className={`w-2.5 h-2.5 rounded-full transition-all ${
                  current === idx ? 'bg-brand-gold w-8' : 'bg-gray-700 hover:bg-gray-500'
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>

          <button
            onClick={next}
            className="w-10 h-10 rounded-full bg-brand-dark border border-gray-700 flex items-center justify-center text-gray-400 hover:text-white hover:border-brand-gold transition-colors focus:outline-none"
            aria-label="Next Review"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
