'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Camera, Lock, Mail, ArrowRight, ShieldCheck, AlertCircle } from 'lucide-react';

import Logo from '@/components/ui/Logo';

export default function AdminLoginPage() {
  const [email, setEmail] = useState('admin@aurastudio.com');
  const [password, setPassword] = useState('admin123');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setLoading(true);

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || 'Login failed.');
      } else {
        router.push('/admin');
      }
    } catch (err) {
      setErrorMsg('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-brand-dark flex items-center justify-center p-4">
      <div className="max-w-md w-full glass-card p-8 sm:p-10 rounded-3xl space-y-6 border-brand-gold/30">
        <div className="text-center space-y-2 flex flex-col items-center">
          <Logo size="lg" />
          <p className="text-xs text-gray-400 font-light mt-3">
            Enter creative director credentials to access the studio control panel.
          </p>
        </div>

        {errorMsg && (
          <div className="p-3.5 rounded-xl bg-rose-950/60 border border-rose-800 text-rose-300 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs uppercase tracking-wider text-gray-400 mb-1 font-medium">
              Admin Email
            </label>
            <div className="relative">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-brand-charcoal border border-gray-800 rounded-xl px-4 py-3 pl-10 text-sm text-white focus:outline-none focus:border-brand-gold"
              />
              <Mail className="w-4 h-4 text-gray-500 absolute left-3.5 top-3.5" />
            </div>
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider text-gray-400 mb-1 font-medium">
              Password
            </label>
            <div className="relative">
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-brand-charcoal border border-gray-800 rounded-xl px-4 py-3 pl-10 text-sm text-white focus:outline-none focus:border-brand-gold"
              />
              <Lock className="w-4 h-4 text-gray-500 absolute left-3.5 top-3.5" />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full px-6 py-3.5 rounded-full bg-gradient-to-r from-brand-gold to-brand-gold-dark text-black font-semibold text-xs uppercase tracking-wider shadow-xl hover:brightness-110 transition-all flex items-center justify-center gap-2 whitespace-nowrap"
          >
            {loading ? (
              <span>Authenticating...</span>
            ) : (
              <>
                <span>Sign In to Dashboard</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        <div className="pt-4 border-t border-gray-800/80 text-center text-xs text-gray-500">
          <p className="font-mono text-[11px] text-brand-gold/80">Default Seed Credentials:</p>
          <p className="font-mono text-[11px]">admin@aurastudio.com / admin123</p>
        </div>
      </div>
    </div>
  );
}
