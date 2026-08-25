'use client';

import { useState, useEffect } from 'react';
import AdminSidebar from '@/components/admin/AdminSidebar';
import { Calendar, CheckCircle2, XCircle, Clock, Trash2, Filter, Search, Eye } from 'lucide-react';

interface Booking {
  id: string;
  bookingRef: string;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  eventDate: string;
  eventType: string;
  location: string;
  packageName: string;
  addOns: string;
  budgetRange: string;
  message?: string;
  status: string;
  totalAmount: number;
  depositAmount: number;
  createdAt: string;
}

export default function AdminBookingsPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState('ALL');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);

  const fetchBookings = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/bookings?status=${filterStatus}`);
      const data = await res.json();
      setBookings(data.bookings || []);
    } catch (err) {
      console.error('Failed to fetch bookings:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, [filterStatus]);

  const handleUpdateStatus = async (id: string, newStatus: string) => {
    try {
      const res = await fetch(`/api/bookings/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });
      if (res.ok) {
        setBookings((prev) =>
          prev.map((b) => (b.id === id ? { ...b, status: newStatus } : b))
        );
        if (selectedBooking && selectedBooking.id === id) {
          setSelectedBooking({ ...selectedBooking, status: newStatus });
        }
      }
    } catch (err) {
      console.error('Failed to update booking status:', err);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this booking record?')) return;
    try {
      const res = await fetch(`/api/bookings/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setBookings((prev) => prev.filter((b) => b.id !== id));
        if (selectedBooking?.id === id) setSelectedBooking(null);
      }
    } catch (err) {
      console.error('Failed to delete booking:', err);
    }
  };

  const filteredBookings = bookings.filter(
    (b) =>
      b.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.bookingRef.toLowerCase().includes(searchTerm.toLowerCase()) ||
      b.clientEmail.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-brand-dark flex">
      <AdminSidebar />

      <main className="flex-1 p-8 overflow-y-auto space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-800 pb-6">
          <div>
            <span className="text-xs uppercase tracking-[0.25em] text-brand-gold font-medium block">
              Reservations Manager
            </span>
            <h1 className="font-serif text-3xl text-white font-light mt-1">
              Client Bookings & Schedules
            </h1>
          </div>

          {/* Filter Status */}
          <div className="flex items-center gap-3">
            <div className="relative">
              <input
                type="text"
                placeholder="Search ref or client..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="bg-brand-charcoal border border-gray-800 rounded-xl px-4 py-2 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-brand-gold pl-9"
              />
              <Search className="w-3.5 h-3.5 text-gray-500 absolute left-3 top-3" />
            </div>

            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="bg-brand-charcoal border border-gray-800 rounded-xl px-4 py-2 text-xs text-white focus:outline-none focus:border-brand-gold"
            >
              <option value="ALL">All Statuses</option>
              <option value="PENDING">Pending Review</option>
              <option value="CONFIRMED">Confirmed</option>
              <option value="COMPLETED">Completed</option>
              <option value="CANCELLED">Cancelled</option>
            </select>
          </div>
        </div>

        {/* Table */}
        <div className="glass-card rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-gray-300">
              <thead className="bg-brand-charcoal text-[10px] uppercase tracking-widest text-gray-400 border-b border-gray-800">
                <tr>
                  <th className="p-4">Ref</th>
                  <th className="p-4">Client Name</th>
                  <th className="p-4">Contact</th>
                  <th className="p-4">Event Date</th>
                  <th className="p-4">Type & Package</th>
                  <th className="p-4">Status Action</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-800/60">
                {loading ? (
                  <tr>
                    <td colSpan={7} className="p-8 text-center text-gray-400">
                      Loading reservation records...
                    </td>
                  </tr>
                ) : filteredBookings.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="p-8 text-center text-gray-400">
                      No booking records found.
                    </td>
                  </tr>
                ) : (
                  filteredBookings.map((booking) => (
                    <tr key={booking.id} className="hover:bg-brand-charcoal/50 transition-colors">
                      <td className="p-4 font-mono font-bold text-brand-gold">{booking.bookingRef}</td>
                      <td className="p-4 font-medium text-white">{booking.clientName}</td>
                      <td className="p-4">
                        <p>{booking.clientEmail}</p>
                        <p className="text-[11px] text-gray-500">{booking.clientPhone}</p>
                      </td>
                      <td className="p-4 font-mono text-white">{booking.eventDate}</td>
                      <td className="p-4">
                        <p className="font-medium text-white">{booking.eventType}</p>
                        <p className="text-[11px] text-brand-gold/80">{booking.packageName}</p>
                      </td>
                      <td className="p-4">
                        <select
                          value={booking.status}
                          onChange={(e) => handleUpdateStatus(booking.id, e.target.value)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-semibold uppercase tracking-wider focus:outline-none cursor-pointer ${
                            booking.status === 'CONFIRMED'
                              ? 'bg-emerald-950 text-emerald-300 border border-emerald-700'
                              : booking.status === 'COMPLETED'
                              ? 'bg-blue-950 text-blue-300 border border-blue-700'
                              : booking.status === 'CANCELLED'
                              ? 'bg-rose-950 text-rose-300 border border-rose-700'
                              : 'bg-amber-950 text-amber-300 border border-amber-700'
                          }`}
                        >
                          <option value="PENDING" className="bg-brand-dark text-white">PENDING</option>
                          <option value="CONFIRMED" className="bg-brand-dark text-white">CONFIRMED</option>
                          <option value="COMPLETED" className="bg-brand-dark text-white">COMPLETED</option>
                          <option value="CANCELLED" className="bg-brand-dark text-white">CANCELLED</option>
                        </select>
                      </td>
                      <td className="p-4 text-right space-x-2">
                        <button
                          onClick={() => setSelectedBooking(booking)}
                          className="p-1.5 rounded-lg bg-brand-charcoal text-gray-300 hover:text-brand-gold border border-gray-800"
                          title="View Details"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(booking.id)}
                          className="p-1.5 rounded-lg bg-rose-950/60 text-rose-400 hover:text-rose-200 border border-rose-800"
                          title="Delete Booking"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Modal Detail Drawer */}
        {selectedBooking && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
            <div className="glass-card max-w-xl w-full p-8 rounded-3xl space-y-6 border-brand-gold/40 relative animate-fade-in">
              <div className="flex items-center justify-between border-b border-gray-800 pb-4">
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-brand-gold font-mono">Reference Code</span>
                  <h3 className="font-mono text-2xl font-bold text-white">{selectedBooking.bookingRef}</h3>
                </div>
                <button
                  onClick={() => setSelectedBooking(null)}
                  className="px-3 py-1 rounded-full bg-brand-charcoal text-xs text-gray-400 hover:text-white"
                >
                  Close
                </button>
              </div>

              <div className="space-y-3 text-xs">
                <p><strong>Client:</strong> {selectedBooking.clientName} ({selectedBooking.clientEmail})</p>
                <p><strong>Phone:</strong> {selectedBooking.clientPhone}</p>
                <p><strong>Event Date:</strong> {selectedBooking.eventDate}</p>
                <p><strong>Type:</strong> {selectedBooking.eventType}</p>
                <p><strong>Venue:</strong> {selectedBooking.location}</p>
                <p><strong>Package:</strong> {selectedBooking.packageName}</p>
                <p><strong>Selected Add-ons:</strong> {selectedBooking.addOns || 'None'}</p>
                <p><strong>Budget Range:</strong> {selectedBooking.budgetRange}</p>
                {selectedBooking.message && (
                  <div className="p-4 rounded-xl bg-brand-charcoal border border-gray-800 text-gray-300 italic">
                    &ldquo;{selectedBooking.message}&rdquo;
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
