import Link from 'next/link';
import { redirect } from 'next/navigation';
import { cookies } from 'next/headers';
import { verifyJWT } from '@/lib/auth';
import { prisma } from '@/lib/db';
import AdminSidebar from '@/components/admin/AdminSidebar';
import { Calendar, DollarSign, Mail, Image as ImageIcon, ArrowUpRight, CheckCircle2, Clock } from 'lucide-react';

export const revalidate = 0; // Dynamic route

async function getDashboardMetrics() {
  const [bookings, inquiries, galleryCount] = await Promise.all([
    prisma.booking.findMany({ orderBy: { createdAt: 'desc' } }),
    prisma.inquiry.findMany({ orderBy: { createdAt: 'desc' } }),
    prisma.galleryImage.count(),
  ]);

  const totalBookings = bookings.length;
  const confirmedBookings = bookings.filter((b) => b.status === 'CONFIRMED').length;
  const pendingBookings = bookings.filter((b) => b.status === 'PENDING').length;
  const unreadInquiries = inquiries.filter((i) => i.status === 'UNREAD').length;

  const totalPipelineRevenue = bookings.reduce((sum, b) => sum + (b.totalAmount || 0), 0);

  return {
    bookings,
    inquiries,
    totalBookings,
    confirmedBookings,
    pendingBookings,
    unreadInquiries,
    galleryCount,
    totalPipelineRevenue,
  };
}

export default async function AdminDashboardPage() {
  const cookieStore = cookies();
  const token = cookieStore.get('aura_token')?.value;

  if (!token || !(await verifyJWT(token))) {
    redirect('/admin/login');
  }

  const metrics = await getDashboardMetrics();

  return (
    <div className="min-h-screen bg-brand-dark flex">
      <AdminSidebar />

      <main className="flex-1 p-8 overflow-y-auto space-y-8">
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-800 pb-6">
          <div>
            <span className="text-xs uppercase tracking-[0.25em] text-brand-gold font-medium block">
              Atelier Command Center
            </span>
            <h1 className="font-serif text-3xl text-white font-light mt-1">
              Studio Performance Overview
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/admin/bookings"
              className="px-4 py-2 rounded-xl bg-brand-gold text-black font-semibold text-xs uppercase tracking-wider hover:bg-brand-gold-light transition-all"
            >
              Manage Bookings
            </Link>
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="glass-card p-6 rounded-2xl space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-400 uppercase tracking-widest">Total Bookings</span>
              <div className="w-9 h-9 rounded-xl bg-brand-gold/10 text-brand-gold flex items-center justify-center">
                <Calendar className="w-5 h-5" />
              </div>
            </div>
            <p className="font-serif text-3xl text-white font-bold">{metrics.totalBookings}</p>
            <p className="text-[11px] text-emerald-400 font-medium">
              {metrics.confirmedBookings} Confirmed • {metrics.pendingBookings} Pending Review
            </p>
          </div>

          <div className="glass-card p-6 rounded-2xl space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-400 uppercase tracking-widest">Revenue Pipeline</span>
              <div className="w-9 h-9 rounded-xl bg-emerald-950 text-emerald-400 flex items-center justify-center">
                <DollarSign className="w-5 h-5" />
              </div>
            </div>
            <p className="font-serif text-3xl text-brand-gold font-bold">
              ${metrics.totalPipelineRevenue.toLocaleString()}
            </p>
            <p className="text-[11px] text-gray-400">Total contracted commissions</p>
          </div>

          <div className="glass-card p-6 rounded-2xl space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-400 uppercase tracking-widest">Unread Inquiries</span>
              <div className="w-9 h-9 rounded-xl bg-amber-950 text-amber-400 flex items-center justify-center">
                <Mail className="w-5 h-5" />
              </div>
            </div>
            <p className="font-serif text-3xl text-white font-bold">{metrics.unreadInquiries}</p>
            <p className="text-[11px] text-amber-400 font-medium">Action required in Inbox</p>
          </div>

          <div className="glass-card p-6 rounded-2xl space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-400 uppercase tracking-widest">Gallery Assets</span>
              <div className="w-9 h-9 rounded-xl bg-brand-dark border border-gray-700 text-gray-300 flex items-center justify-center">
                <ImageIcon className="w-5 h-5" />
              </div>
            </div>
            <p className="font-serif text-3xl text-white font-bold">{metrics.galleryCount}</p>
            <p className="text-[11px] text-gray-400">Live published photographs</p>
          </div>
        </div>

        {/* Recent Bookings Activity Table */}
        <div className="glass-card p-6 rounded-2xl space-y-4">
          <div className="flex items-center justify-between border-b border-gray-800 pb-4">
            <h3 className="font-serif text-xl text-white font-normal">Recent Booking Submissions</h3>
            <Link href="/admin/bookings" className="text-xs text-brand-gold hover:underline flex items-center gap-1">
              View All ({metrics.totalBookings})
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-gray-300">
              <thead className="text-[10px] uppercase tracking-widest text-gray-500 border-b border-gray-800">
                <tr>
                  <th className="pb-3">Ref</th>
                  <th className="pb-3">Client</th>
                  <th className="pb-3">Event Date</th>
                  <th className="pb-3">Type</th>
                  <th className="pb-3">Package</th>
                  <th className="pb-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-800/60">
                {metrics.bookings.slice(0, 5).map((b) => (
                  <tr key={b.id} className="hover:bg-brand-charcoal/50">
                    <td className="py-3 font-mono font-bold text-brand-gold">{b.bookingRef}</td>
                    <td className="py-3 font-medium text-white">{b.clientName}</td>
                    <td className="py-3">{b.eventDate}</td>
                    <td className="py-3">{b.eventType}</td>
                    <td className="py-3">{b.packageName}</td>
                    <td className="py-3">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider ${
                        b.status === 'CONFIRMED'
                          ? 'bg-emerald-950 text-emerald-300 border border-emerald-800'
                          : 'bg-amber-950 text-amber-300 border border-amber-800'
                      }`}>
                        {b.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
