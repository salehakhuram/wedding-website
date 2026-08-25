'use client';

import { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, AlertCircle, MessageSquare, ChevronDown } from 'lucide-react';

const FAQS = [
  {
    q: 'How far in advance should we book our wedding date?',
    a: 'We recommend booking 6 to 12 months in advance for peak wedding season dates (September through May). Destination weddings requiring travel arrangements should ideally be reserved 9 to 14 months prior.',
  },
  {
    q: 'What is your payment breakdown and deposit requirement?',
    a: 'We require a retainer deposit upon contract signing to lock your date (ranging from $800 to $2,000 depending on package). The remaining balance is split into two installments: 50% one month prior to the event, and 50% upon final gallery delivery.',
  },
  {
    q: 'How long until we receive our final edited photo gallery?',
    a: 'You will receive your 50+ image Sneak Peek gallery within 24 to 48 hours. Your complete color-graded high-resolution gallery and online proofing portal will be delivered within 4 to 6 weeks.',
  },
  {
    q: 'Do you travel internationally for destination weddings?',
    a: 'Yes! Over 40% of our annual commissions are destination weddings across Lake Como, Amalfi Coast, Santorini, Dubai, Paris, and Bali. Travel and accommodation fees are tailored transparently without markup.',
  },
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'General Wedding Inquiry',
    message: '',
    honeypot: '',
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [activeFaq, setActiveFaq] = useState<number | null>(0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setLoading(true);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || 'Failed to submit inquiry.');
      } else {
        setSubmitted(true);
      }
    } catch (err) {
      setErrorMsg('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-32 pb-24 bg-brand-dark min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs uppercase tracking-[0.25em] text-brand-gold font-medium block">
            Atelier Concierge
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl text-white font-light">
            Contact & Inquiries
          </h1>
          <p className="text-gray-400 text-sm font-light leading-relaxed">
            We would love to hear about your celebration. Fill out our atelier inquiry form below or reach us directly via phone or WhatsApp.
          </p>
        </div>

        {/* Form + Studio Info */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20">
          {/* Form */}
          <div className="lg:col-span-7">
            {submitted ? (
              <div className="glass-card p-10 rounded-2xl text-center space-y-4 border-brand-gold/40">
                <CheckCircle2 className="w-12 h-12 text-brand-gold mx-auto" />
                <h3 className="font-serif text-3xl text-white font-normal">Message Sent!</h3>
                <p className="text-sm text-gray-300 font-light">
                  Thank you for reaching out to AURA Studio. A Senior Representative will respond to your inquiry within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="glass-card p-8 rounded-2xl space-y-6">
                <h3 className="font-serif text-2xl text-white font-normal border-b border-gray-800 pb-3">
                  Send an Inquiry
                </h3>

                {errorMsg && (
                  <div className="p-4 rounded-xl bg-rose-950/60 border border-rose-800 text-rose-300 text-xs flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                {/* Honeypot */}
                <input
                  type="text"
                  name="honeypot"
                  value={formData.honeypot}
                  onChange={(e) => setFormData({ ...formData, honeypot: e.target.value })}
                  className="hidden"
                  tabIndex={-1}
                  autoComplete="off"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-gray-400 mb-1 font-medium">Your Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="Zara Alvi"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-brand-charcoal border border-gray-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-brand-gold"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-gray-400 mb-1 font-medium">Email Address *</label>
                    <input
                      type="email"
                      required
                      placeholder="zara@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-brand-charcoal border border-gray-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-brand-gold"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-gray-400 mb-1 font-medium">Phone Number</label>
                    <input
                      type="tel"
                      placeholder="+1 (555) 000-0000"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-brand-charcoal border border-gray-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-brand-gold"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-gray-400 mb-1 font-medium">Subject *</label>
                    <input
                      type="text"
                      required
                      placeholder="Destination Wedding / Inquiry"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full bg-brand-charcoal border border-gray-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-brand-gold"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-gray-400 mb-1 font-medium">Message *</label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Tell us about your wedding location, guest count, and shooting preferences..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-brand-charcoal border border-gray-800 rounded-xl p-4 text-sm text-white focus:outline-none focus:border-brand-gold"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 rounded-full bg-gradient-to-r from-brand-gold to-brand-gold-dark text-black font-semibold text-xs uppercase tracking-[0.2em] shadow-xl hover:brightness-110 transition-all flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <span>Sending Message...</span>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send Direct Message</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Info & Map Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="glass-card p-8 rounded-2xl space-y-6">
              <h3 className="font-serif text-2xl text-white font-normal border-b border-gray-800 pb-3">
                Studio Contact Details
              </h3>

              <div className="space-y-4 text-sm font-light">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-brand-gold mt-1 shrink-0" />
                  <div>
                    <strong className="text-white font-medium block">AURA Studio Flagship</strong>
                    <span className="text-gray-400 text-xs">740 Fifth Avenue, Suite 1800, New York, NY 10019</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-brand-gold shrink-0" />
                  <div>
                    <strong className="text-white font-medium block">Phone Concierge</strong>
                    <span className="text-gray-400 text-xs">+1 (212) 555-0199</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-brand-gold shrink-0" />
                  <div>
                    <strong className="text-white font-medium block">Email Concierge</strong>
                    <span className="text-gray-400 text-xs">concierge@aurastudio.com</span>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href="https://wa.me/12125550199"
                  target="_blank"
                  rel="noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-3 rounded-xl bg-emerald-950/80 border border-emerald-700 text-emerald-300 text-xs font-semibold uppercase tracking-wider hover:bg-emerald-900 transition-colors"
                >
                  <MessageSquare className="w-4 h-4" />
                  Chat on WhatsApp Business
                </a>
              </div>
            </div>

            {/* Interactive Map Simulation Frame */}
            <div className="relative h-64 rounded-2xl overflow-hidden glass-card border-gray-800 flex items-center justify-center bg-brand-charcoal text-center p-6 space-y-2">
              <div className="space-y-2">
                <MapPin className="w-8 h-8 text-brand-gold mx-auto animate-bounce" />
                <p className="font-serif text-lg text-white">Fifth Avenue Atelier Location</p>
                <p className="text-xs text-gray-400 font-mono">40.7624° N, 73.9738° W • Open by Appointment</p>
              </div>
            </div>
          </div>
        </div>

        {/* FAQs Accordion */}
        <div className="max-w-4xl mx-auto pt-12 border-t border-gray-800">
          <div className="text-center mb-10 space-y-2">
            <span className="text-xs uppercase tracking-[0.25em] text-brand-gold font-medium block">
              Quick Answers
            </span>
            <h2 className="font-serif text-3xl text-white font-light">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq, i) => {
              const isOpen = activeFaq === i;
              return (
                <div key={i} className="glass-card rounded-xl overflow-hidden">
                  <button
                    onClick={() => setActiveFaq(isOpen ? null : i)}
                    className="w-full p-5 text-left flex items-center justify-between font-serif text-lg text-white hover:text-brand-gold transition-colors focus:outline-none"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown className={`w-5 h-5 transition-transform duration-300 ${isOpen ? 'rotate-180 text-brand-gold' : 'text-gray-500'}`} />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-xs text-gray-400 font-light leading-relaxed border-t border-gray-800/60 pt-3">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
