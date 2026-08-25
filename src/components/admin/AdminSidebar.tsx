'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { LayoutDashboard, Calendar, Image as ImageIcon, Mail, DollarSign, LogOut, Camera, ShieldCheck } from 'lucide-react';

import Logo from '@/components/ui/Logo';

const ADMIN_LINKS = [
  { name: 'Dashboard', href: '/admin', icon: LayoutDashboard },
  { name: 'Bookings', href: '/admin/bookings', icon: Calendar },
  { name: 'Gallery CMS', href: '/admin/gallery', icon: ImageIcon },
  { name: 'Inquiry Inbox', href: '/admin/inquiries', icon: Mail },
  { name: 'Package Pricing', href: '/admin/packages', icon: DollarSign },
];

export default function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      router.push('/admin/login');
    } catch (err) {
      console.error('Logout error:', err);
    }
  };

  return (
    <aside className="w-64 bg-brand-charcoal border-r border-gray-800 min-h-screen flex flex-col justify-between p-6">
      <div className="space-y-8">
        {/* Brand Logo */}
        <Link href="/" className="group flex items-center border-b border-gray-800 pb-6">
          <Logo size="sm" />
        </Link>

        {/* Navigation Links */}
        <nav className="space-y-1.5">
          {ADMIN_LINKS.map((link) => {
            const Icon = link.icon;
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-xs uppercase tracking-wider transition-all ${
                  isActive
                    ? 'bg-brand-gold text-black font-semibold shadow-lg shadow-brand-gold/20'
                    : 'text-gray-400 hover:text-white hover:bg-brand-dark/50'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{link.name}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Logout */}
      <div className="border-t border-gray-800 pt-6">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs uppercase tracking-wider text-rose-400 hover:bg-rose-950/40 border border-rose-900/30 transition-all"
        >
          <LogOut className="w-4 h-4" />
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
}
