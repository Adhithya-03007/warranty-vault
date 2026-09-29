import Link from 'next/link';
import {
  ShieldCheck,
  Mail,
  Lock,
  ExternalLink,
  ScanLine,
  FileText,
  BarChart3,
} from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-[#DCE3D6] bg-[#F1EEE3] py-14 text-[#687468]">

      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">

        {/* Main Footer */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">

          {/* Brand */}
          <div className="space-y-5 md:col-span-1">

            <Link
              href="/"
              className="group flex items-center gap-2.5"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#C9D6C3] bg-[#E5EDE0] shadow-sm transition-all group-hover:bg-[#DCE7D6]">
                <ShieldCheck className="h-4.5 w-4.5 text-[#60765A]" />
              </div>

              <span className="text-base font-bold tracking-tight text-[#29382D]">
                Warranty
                <span className="text-[#71866B]">Wise</span>
              </span>

              <span className="rounded-md border border-[#CBD8C5] bg-[#E8EFE3] px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-widest text-[#61765B]">
                AI
              </span>
            </Link>

            <p className="max-w-xs text-xs leading-6 text-[#748075]">
              Your digital home for warranty cards, invoices, product
              information, and expiry reminders. Keep everything important
              in one secure place.
            </p>

            {/* Status */}
            <div className="flex flex-wrap items-center gap-2">

              <div className="flex items-center gap-2 rounded-full border border-[#D3DED0] bg-[#E8EFE3] px-3 py-1.5 text-[10px] font-semibold text-[#61765B]">
                <div className="h-1.5 w-1.5 rounded-full bg-[#71866B]" />
                Secure Storage
              </div>

              <div className="flex items-center gap-2 rounded-full border border-[#DDDCCF] bg-[#F8F5EB] px-3 py-1.5 text-[10px] font-semibold text-[#777D6F]">
                AI Powered
              </div>

            </div>

          </div>

          {/* Product */}
          <div>

            <h4 className="mb-5 text-xs font-bold uppercase tracking-wider text-[#455445]">
              WarrantyWise
            </h4>

            <ul className="space-y-3 text-xs">

              <li>
                <Link
                  href="/dashboard"
                  className="flex items-center gap-2 transition-colors hover:text-[#52694F]"
                >
                  <BarChart3 className="h-3.5 w-3.5 text-[#7D8E78]" />
                  Dashboard
                </Link>
              </li>

              <li>
                <Link
                  href="/warranties"
                  className="flex items-center gap-2 transition-colors hover:text-[#52694F]"
                >
                  <FileText className="h-3.5 w-3.5 text-[#7D8E78]" />
                  My Warranties
                </Link>
              </li>

              <li>
                <Link
                  href="/login"
                  className="flex items-center gap-2 transition-colors hover:text-[#52694F]"
                >
                  <Lock className="h-3.5 w-3.5 text-[#7D8E78]" />
                  Sign In
                </Link>
              </li>

              <li>
                <Link
                  href="/signup"
                  className="flex items-center gap-2 transition-colors hover:text-[#52694F]"
                >
                  <ScanLine className="h-3.5 w-3.5 text-[#7D8E78]" />
                  Get Started
                </Link>
              </li>

            </ul>

          </div>

          {/* Features */}
          <div>

            <h4 className="mb-5 text-xs font-bold uppercase tracking-wider text-[#455445]">
              Features
            </h4>

            <ul className="space-y-3 text-xs">

              <li className="flex items-center gap-2">
                <ScanLine className="h-3.5 w-3.5 text-[#7D8E78]" />
                AI Warranty Scanner
              </li>

              <li className="flex items-center gap-2">
                <FileText className="h-3.5 w-3.5 text-[#7D8E78]" />
                Digital Warranty Vault
              </li>

              <li className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 text-[#7D8E78]" />
                Expiry Email Reminders
              </li>

              <li className="flex items-center gap-2">
                <BarChart3 className="h-3.5 w-3.5 text-[#7D8E78]" />
                Warranty Analytics
              </li>

            </ul>

          </div>

          {/* Technology */}
          <div>

            <h4 className="mb-5 text-xs font-bold uppercase tracking-wider text-[#455445]">
              Technology
            </h4>

            <ul className="space-y-3 text-xs">

              <li className="flex items-center gap-2">
                <Lock className="h-3.5 w-3.5 text-[#71866B]" />
                Supabase Authentication
              </li>

              <li className="flex items-center gap-2">
                <ShieldCheck className="h-3.5 w-3.5 text-[#71866B]" />
                Supabase RLS & Storage
              </li>

              <li className="flex items-center gap-2">
                <ScanLine className="h-3.5 w-3.5 text-[#71866B]" />
                Groq Vision AI
              </li>

              <li className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 text-[#71866B]" />
                Resend Email Alerts
              </li>

              <li className="flex items-center gap-2">
                <BarChart3 className="h-3.5 w-3.5 text-[#71866B]" />
                Recharts Analytics
              </li>

            </ul>

          </div>

        </div>

        {/* Bottom */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#D8DED2] pt-7 text-xs sm:flex-row">

          <p className="text-[#7B857A]">
            © {new Date().getFullYear()} WarrantyWise. All rights reserved.
          </p>

          <div className="flex items-center gap-5 text-[#899288]">

            <span className="flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-[#71866B]" />
              Secure & Private
            </span>

            <span className="hidden text-[#C1C8BD] sm:inline">
              •
            </span>

            <span className="flex items-center gap-1.5">
              <ExternalLink className="h-3.5 w-3.5 text-[#71866B]" />
              Digital Warranty Vault
            </span>

          </div>

        </div>

      </div>
    </footer>
  );
}