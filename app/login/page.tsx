'use client';

import { useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import {
  ShieldCheck,
  Mail,
  Lock,
  ArrowRight,
  AlertCircle,
} from 'lucide-react';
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

      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        throw error;
      }

      router.push(redirectTo);
      router.refresh();
    } catch (err: any) {
      console.warn('Supabase Auth error:', err);

      setErrorMsg(
        err.message || 'Login failed. Please check your email and password.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md bg-[#FFFDF7] rounded-3xl p-8 sm:p-10 border border-[#DCE3D6] shadow-[0_20px_60px_rgba(82,105,79,0.12)] space-y-6 relative z-10">

      {/* Header */}
      <div className="text-center space-y-3">

        <Link
          href="/"
          className="inline-flex items-center gap-3 group"
        >
          <div className="w-11 h-11 rounded-xl bg-[#E5ECE0] border border-[#CFDCC9] flex items-center justify-center">
            <ShieldCheck className="w-5 h-5 text-[#52694F]" />
          </div>

          <span className="font-bold text-xl text-[#29382D] tracking-tight">
            Warranty<span className="text-[#71866B]">Wise</span>
          </span>

          <span className="px-2 py-0.5 rounded-md bg-[#E5ECE0] text-[#52694F] text-[10px] font-bold">
            AI
          </span>
        </Link>

        <h2 className="text-2xl font-extrabold text-[#29382D] tracking-tight pt-2">
          Welcome Back
        </h2>

        <p className="text-sm text-[#7A857B]">
          Sign in to access your WarrantyWise account
        </p>
      </div>

      {/* Error */}
      {errorMsg && (
        <div className="p-3 rounded-xl bg-[#F8EDEA] border border-[#E8CEC6] text-[#8E6251] text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-[#9A6855] shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Login Form */}
      <form onSubmit={handleLogin} className="space-y-5">

        {/* Email */}
        <div>
          <label className="block text-xs font-semibold text-[#526057] mb-2">
            Email Address
          </label>

          <div className="relative">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com"
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#F3F5EF] border border-[#DCE3D6] text-[#29382D] text-sm placeholder:text-[#9AA39A] focus:outline-none focus:border-[#71866B] focus:ring-2 focus:ring-[#71866B]/10 transition-all"
            />

            <Mail className="w-4 h-4 text-[#7B897A] absolute left-3.5 top-3.5" />
          </div>
        </div>

        {/* Password */}
        <div>
          <label className="block text-xs font-semibold text-[#526057] mb-2">
            Password
          </label>

          <div className="relative">
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#F3F5EF] border border-[#DCE3D6] text-[#29382D] text-sm placeholder:text-[#9AA39A] focus:outline-none focus:border-[#71866B] focus:ring-2 focus:ring-[#71866B]/10 transition-all"
            />

            <Lock className="w-4 h-4 text-[#7B897A] absolute left-3.5 top-3.5" />
          </div>
        </div>

        {/* Sign In Button */}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full py-3.5 rounded-xl font-bold bg-[#52694F] hover:bg-[#43583F] disabled:opacity-60 disabled:cursor-not-allowed text-white text-sm shadow-lg shadow-[#52694F]/15 transition-all flex items-center justify-center gap-2"
        >
          <span>{isLoading ? 'Signing In...' : 'Sign In'}</span>

          {!isLoading && (
            <ArrowRight className="w-4 h-4" />
          )}
        </button>
      </form>

      {/* Sign Up */}
      <p className="text-center text-sm text-[#7A857B]">
        Don't have an account?{' '}
        <Link
          href="/signup"
          className="text-[#52694F] font-bold hover:text-[#43583F] hover:underline"
        >
          Sign Up Free
        </Link>
      </p>

    </div>
  );
}

export default function LoginPage() {
  return (
    <div className="min-h-[85vh] flex items-center justify-center px-4 py-20 relative bg-[#F7F4EA]">

      {/* Soft background decoration */}
      <div className="absolute top-10 left-10 w-64 h-64 bg-[#DCE7D6] rounded-full blur-3xl opacity-50" />

      <div className="absolute bottom-0 right-10 w-72 h-72 bg-[#E9E3D4] rounded-full blur-3xl opacity-50" />

      <Suspense
        fallback={
          <div className="text-sm text-[#71806F]">
            Loading...
          </div>
        }
      >
        <LoginContent />
      </Suspense>
    </div>
  );
}