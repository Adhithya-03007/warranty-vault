'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  ShieldCheck,
  Sparkles,
  LayoutDashboard,
  FileText,
  Settings,
  LogOut,
  User,
} from 'lucide-react';
import { createClient } from '@/lib/supabase/client';

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();

  const [user, setUser] = useState<any>(null);
  const [isDemoUser, setIsDemoUser] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const checkUser = async () => {
      if (typeof window !== 'undefined') {
        const demoAuth = localStorage.getItem('wv_demo_user');

        if (demoAuth) {
          setUser({ email: 'demo@warrantyvault.ai' });
          setIsDemoUser(true);
          return;
        }
      }

      const supabase = createClient();
      const { data } = await supabase.auth.getUser();

      if (data.user) {
        setUser(data.user);
        setIsDemoUser(false);
      } else {
        setUser(null);
      }
    };

    checkUser();
  }, [pathname]);

  const handleSignOut = async () => {
    if (isDemoUser && typeof window !== 'undefined') {
      localStorage.removeItem('wv_demo_user');

      document.cookie =
        'wv_demo_user=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT;';
    } else {
      const supabase = createClient();
      await supabase.auth.signOut();
    }

    setUser(null);
    router.push('/');
    router.refresh();
  };

  return (
    <nav
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'border-b border-[#DCE3D6] bg-[#FFFDF7]/90 py-3 shadow-[0_8px_30px_rgba(70,85,67,0.08)] backdrop-blur-xl'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-6 lg:px-8">

        {/* Logo */}
        <Link href="/" className="group flex items-center gap-2.5">

          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#C9D6C3] bg-[#E8EFE3] shadow-sm transition-all duration-300 group-hover:bg-[#DCE7D6]">
            <ShieldCheck className="h-5 w-5 text-[#5F7659] transition-transform group-hover:scale-110" />
          </div>

          <div className="flex flex-col">
            <span className="flex items-center gap-1.5 text-lg font-bold tracking-tight text-[#29382D]">
              Warranty
              <span className="text-[#71866B]">Wise</span>

              <span className="rounded-md border border-[#CBD8C5] bg-[#EAF0E6] px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-widest text-[#61765B]">
                AI
              </span>
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-1 rounded-full border border-[#DCE3D6] bg-[#FFFDF7]/80 p-1.5 shadow-sm backdrop-blur-md md:flex">

          <Link
            href="/"
            className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
              pathname === '/'
                ? 'border border-[#CBD8C5] bg-[#E8EFE3] text-[#52694F]'
                : 'text-[#758074] hover:bg-[#F0F3EC] hover:text-[#40503F]'
            }`}
          >
            Home
          </Link>

          {user && (
            <>
              <Link
                href="/dashboard"
                className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-all ${
                  pathname === '/dashboard'
                    ? 'border border-[#CBD8C5] bg-[#E8EFE3] text-[#52694F]'
                    : 'text-[#758074] hover:bg-[#F0F3EC] hover:text-[#40503F]'
                }`}
              >
                <LayoutDashboard className="h-4 w-4" />
                Dashboard
              </Link>

              <Link
                href="/warranties"
                className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-all ${
                  pathname === '/warranties'
                    ? 'border border-[#CBD8C5] bg-[#E8EFE3] text-[#52694F]'
                    : 'text-[#758074] hover:bg-[#F0F3EC] hover:text-[#40503F]'
                }`}
              >
                <FileText className="h-4 w-4" />
                My Warranties
              </Link>

              <Link
                href="/settings"
                className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-all ${
                  pathname === '/settings'
                    ? 'border border-[#CBD8C5] bg-[#E8EFE3] text-[#52694F]'
                    : 'text-[#758074] hover:bg-[#F0F3EC] hover:text-[#40503F]'
                }`}
              >
                <Settings className="h-4 w-4" />
                Settings
              </Link>
            </>
          )}
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-3">

          {user ? (
            <div className="flex items-center gap-3">

              <div className="hidden items-center gap-2 rounded-full border border-[#DCE3D6] bg-[#FFFDF7] px-3 py-1.5 text-xs text-[#5F6C60] shadow-sm sm:flex">
                <User className="h-3.5 w-3.5 text-[#71866B]" />

                <span className="max-w-[120px] truncate">
                  {user.email}
                </span>

                {isDemoUser && (
                  <span className="rounded bg-[#F2EBD7] px-1.5 py-0.5 text-[10px] font-medium text-[#8A7447]">
                    Demo
                  </span>
                )}
              </div>

              <button
                onClick={handleSignOut}
                className="flex items-center gap-2 rounded-xl border border-[#DCE3D6] bg-[#FFFDF7] px-3.5 py-2 text-sm font-medium text-[#667166] transition-all hover:border-[#D2BEB8] hover:bg-[#FAF3F1] hover:text-[#9A6258]"
              >
                <LogOut className="h-4 w-4" />
                <span className="hidden sm:inline">Sign Out</span>
              </button>

            </div>
          ) : (
            <div className="flex items-center gap-2.5">

              <Link
                href="/login"
                className="rounded-xl px-4 py-2 text-sm font-medium text-[#5D695E] transition-all hover:bg-[#EEF2EB] hover:text-[#394839]"
              >
                Sign In
              </Link>

              <Link
                href="/signup"
                className="flex items-center gap-2 rounded-xl bg-[#71866B] px-4 py-2 text-sm font-semibold text-white shadow-md shadow-[#71866B]/15 transition-all hover:-translate-y-0.5 hover:bg-[#60755A] hover:shadow-lg"
              >
                <Sparkles className="h-4 w-4" />
                Get Started
              </Link>

            </div>
          )}

        </div>
      </div>
    </nav>
  );
}