import Link from 'next/link';
import { ShieldCheck, Mail, Lock, ExternalLink, Code2 } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-slate-800/80 bg-[#070a11] text-slate-400 text-sm py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand Col */}
          <div className="md:col-span-1 space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-cyan-500 to-blue-600 p-0.5">
                <div className="w-full h-full bg-[#090d16] rounded-[6px] flex items-center justify-center">
                  <ShieldCheck className="w-4 h-4 text-cyan-400" />
                </div>
              </div>
              <span className="font-bold text-white text-base tracking-tight">
                Warranty<span className="text-cyan-400">Vault</span> AI
              </span>
            </Link>
            <p className="text-slate-400 text-xs leading-relaxed">
              Next-gen automated warranty tracker powered by Groq Vision AI, Supabase RLS security, and Resend email alerts. Never lose another claim again.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                <span>Supabase Live</span>
              </div>
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs">
                <span>Groq Vision Llama-3.2</span>
              </div>
            </div>
          </div>

          {/* Column 2: Navigation */}
          <div>
            <h4 className="font-semibold text-slate-200 text-xs uppercase tracking-wider mb-4">
              Product Links
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link href="/dashboard" className="hover:text-cyan-400 transition-colors">
                  Analytics Dashboard
                </Link>
              </li>
              <li>
                <Link href="/warranties" className="hover:text-cyan-400 transition-colors">
                  Warranty Inventory (CRUD)
                </Link>
              </li>
              <li>
                <Link href="/settings" className="hover:text-cyan-400 transition-colors">
                  API Keys & Setup Configurator
                </Link>
              </li>
              <li>
                <Link href="/login" className="hover:text-cyan-400 transition-colors">
                  Supabase Authentication
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Mandatory Tech Specs */}
          <div>
            <h4 className="font-semibold text-slate-200 text-xs uppercase tracking-wider mb-4">
              Tech Stack & APIs
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li className="flex items-center gap-2 text-slate-400">
                <Lock className="w-3.5 h-3.5 text-cyan-400" />
                Supabase Auth & RLS Database
              </li>
              <li className="flex items-center gap-2 text-slate-400">
                <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
                Groq Vision Llama 3.2 OCR
              </li>
              <li className="flex items-center gap-2 text-slate-400">
                <Mail className="w-3.5 h-3.5 text-cyan-400" />
                Resend Automated Email Alerts
              </li>
              <li className="flex items-center gap-2 text-slate-400">
                <ExternalLink className="w-3.5 h-3.5 text-cyan-400" />
                Recharts Analytics & Shadcn UI
              </li>
            </ul>
          </div>

          {/* Column 4: Quick Guide */}
          <div>
            <h4 className="font-semibold text-slate-200 text-xs uppercase tracking-wider mb-4">
              Developer Tip
            </h4>
            <p className="text-slate-400 text-xs leading-relaxed mb-3">
              Disable <strong>Confirm Email</strong> in Supabase Auth settings while developing for seamless 1-click registration.
            </p>
            <div className="p-3 rounded-lg bg-slate-900/80 border border-slate-800 text-[11px] text-slate-400">
              <code>Authentication &rarr; Providers &rarr; Email &rarr; Off</code>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-800/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p>© {new Date().getFullYear()} WarrantyVault AI. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span className="text-slate-500">Protected Routes Enforced</span>
            <span className="text-slate-500">&bull;</span>
            <span className="text-slate-500">Supabase Storage Receipts</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
