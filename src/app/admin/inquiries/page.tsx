'use client';

import { useState, useEffect } from 'react';
import AdminSidebar from '@/components/admin/AdminSidebar';
import { Mail, CheckCircle2, Trash2, User, Phone, MessageSquare } from 'lucide-react';
import { InquiryData } from '@/types';

export default function AdminInquiriesPage() {
  const [inquiries, setInquiries] = useState<InquiryData[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchInquiries = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/contact');
      const data = await res.json();
      setInquiries(data.inquiries || []);
    } catch (err) {
      console.error('Failed to fetch inquiries:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInquiries();
  }, []);

  const handleUpdateStatus = async (id: string, newStatus: string) => {
    try {
      const res = await fetch(`/api/contact/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });
      if (res.ok) {
        setInquiries((prev) =>
          prev.map((inq) => (inq.id === id ? { ...inq, status: newStatus as any } : inq))
        );
      }
    } catch (err) {
      console.error('Failed to update inquiry status:', err);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this message?')) return;
    try {
      const res = await fetch(`/api/contact/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setInquiries((prev) => prev.filter((inq) => inq.id !== id));
      }
    } catch (err) {
      console.error('Failed to delete inquiry:', err);
    }
  };

  return (
    <div className="min-h-screen bg-brand-dark flex">
      <AdminSidebar />

      <main className="flex-1 p-8 overflow-y-auto space-y-8">
        {/* Header */}
        <div className="border-b border-gray-800 pb-6">
          <span className="text-xs uppercase tracking-[0.25em] text-brand-gold font-medium block">
            Atelier Inbox
          </span>
          <h1 className="font-serif text-3xl text-white font-light mt-1">
            Client Contact Inquiries
          </h1>
        </div>

        <div className="space-y-4">
          {loading ? (
            <div className="p-8 text-center text-gray-400 font-light">Loading inbox messages...</div>
          ) : inquiries.length === 0 ? (
            <div className="p-12 text-center text-gray-400 glass-card rounded-2xl">
              No contact inquiries currently in your inbox.
            </div>
          ) : (
            inquiries.map((inq) => (
              <div
                key={inq.id}
                className={`glass-card p-6 rounded-2xl space-y-4 border-l-4 ${
                  inq.status === 'UNREAD'
                    ? 'border-l-amber-500 bg-amber-950/20'
                    : inq.status === 'REPLIED'
                    ? 'border-l-emerald-500'
                    : 'border-l-gray-700'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-gray-800/80 pb-3">
                  <div className="space-y-0.5">
                    <h3 className="font-serif text-xl text-white font-normal">{inq.subject}</h3>
                    <p className="text-xs text-gray-400 flex items-center gap-2">
                      <User className="w-3.5 h-3.5 text-brand-gold" />
                      <strong>{inq.name}</strong> ({inq.email})
                      {inq.phone && <span>• {inq.phone}</span>}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <select
                      value={inq.status}
                      onChange={(e) => handleUpdateStatus(inq.id!, e.target.value)}
                      className="bg-brand-charcoal border border-gray-800 rounded-lg px-3 py-1 text-xs text-white focus:outline-none"
                    >
                      <option value="UNREAD">UNREAD</option>
                      <option value="READ">READ</option>
                      <option value="REPLIED">REPLIED</option>
                    </select>

                    <button
                      onClick={() => handleDelete(inq.id!)}
                      className="p-1.5 rounded-lg bg-rose-950/60 text-rose-400 hover:text-rose-200 border border-rose-800"
                      title="Delete message"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <p className="text-xs text-gray-300 font-light leading-relaxed whitespace-pre-wrap">
                  {inq.message}
                </p>

                <div className="pt-2 flex items-center justify-between text-[11px] text-gray-500">
                  <span>Received: {inq.createdAt ? new Date(inq.createdAt).toLocaleString() : 'Recently'}</span>
                  <a
                    href={`mailto:${inq.email}?subject=RE: ${encodeURIComponent(inq.subject)}`}
                    className="text-brand-gold hover:underline flex items-center gap-1 font-semibold uppercase tracking-wider"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    Reply via Email
                  </a>
                </div>
              </div>
            ))
          )}
        </div>
      </main>
    </div>
  );
}
