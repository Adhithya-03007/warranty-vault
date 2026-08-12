'use client';

import { useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { ShieldCheck, Mail, Lock, ArrowRight, Sparkles, AlertCircle } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';

function LoginContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTo = searchParams.get('redirectTo') || '/dashboard';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMsg(null);

    try {
      const supabase = createClient();
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        throw error;
      }

      router.push(redirectTo);
      router.refresh();
    } catch (err: any) {
      console.warn('Supabase Auth error, offering demo login:', err);
      setErrorMsg(err.message || 'Login failed. Try Instant Demo Mode below!');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDemoLogin = () => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('wv_demo_user', JSON.stringify({ email: 'demo@warrantyvault.ai' }));
      document.cookie = 'wv_demo_user=true; path=/; max-age=86400;';
    }
    router.push('/dashboard');
    router.refresh();
  };

  return (
    <div className="w-full max-w-md glass-panel rounded-3xl p-8 border border-slate-800 shadow-2xl space-y-6 relative z-10">
      
      {/* Header Logo */}
      <div className="text-center space-y-2">
        <Link href="/" className="inline-flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-blue-600 p-0.5 shadow-lg">
            <div className="w-full h-full bg-[#090d16] rounded-[10px] flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-cyan-400" />
            </div>
          </div>
          <span className="font-bold text-xl text-white tracking-tight">
            Warranty<span className="text-cyan-400">Vault</span> AI
          </span>
        </Link>
        <h2 className="text-2xl font-extrabold text-white tracking-tight pt-2">
          Welcome Back
        </h2>
        <p className="text-xs text-slate-400">
          Sign in with your Supabase credentials to access protected routes
        </p>
      </div>

      {errorMsg && (
        <div className="p-3 rounded-xl bg-red-950/40 border border-red-500/30 text-red-300 text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      <form onSubmit={handleLogin} className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-slate-400 mb-1">Email Address</label>
          <div className="relative">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@company.com"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm focus:outline-none focus:border-cyan-500"
            />
            <Mail className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-slate-400 mb-1">Password</label>
          <div className="relative">
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm focus:outline-none focus:border-cyan-500"
            />
            <Lock className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
          </div>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full py-3 rounded-xl font-bold bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white text-sm shadow-lg shadow-cyan-500/20 transition-all flex items-center justify-center gap-2"
        >
          <span>{isLoading ? 'Signing In...' : 'Sign In with Supabase'}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </form>

      <div className="relative flex items-center justify-center my-4">
        <div className="border-t border-slate-800 w-full" />
        <span className="bg-[#0b1220] px-3 text-[11px] text-slate-500 font-semibold uppercase tracking-wider absolute">
          Or Fast Evaluate
        </span>
      </div>

      <button
        onClick={handleDemoLogin}
        className="w-full py-3 rounded-xl font-semibold bg-slate-800 hover:bg-slate-700 text-cyan-400 text-xs border border-cyan-500/30 transition-all flex items-center justify-center gap-2 group"
      >
        <Sparkles className="w-4 h-4 text-cyan-400 group-hover:rotate-12 transition-transform" />
        <span>Instant Demo Mode Login (1-Click)</span>
      </button>

      <p className="text-center text-xs text-slate-400">
        Don't have an account?{' '}
        <Link href="/signup" className="text-cyan-400 font-semibold hover:underline">
          Sign Up Free
        </Link>
      </p>

    </div>
  );
}

export default function LoginPage() {
  return (
    <div className="min-h-[85vh] flex items-center justify-center px-4 py-20 relative">
      <Suspense fallback={<div className="text-xs text-slate-400">Loading auth...</div>}>
        <LoginContent />
      </Suspense>
    </div>
  );
}
