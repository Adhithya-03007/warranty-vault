'use client';

import SetupGuide from '@/components/SetupGuide';
import { Settings as SettingsIcon, ShieldCheck } from 'lucide-react';

export default function SettingsPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-24 space-y-8">
      <div className="border-b border-slate-800 pb-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold mb-2">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>System Configurator</span>
        </div>
        <h1 className="text-3xl font-extrabold text-white tracking-tight flex items-center gap-2">
          <SettingsIcon className="w-7 h-7 text-cyan-400" />
          Settings & Environment Configurator
        </h1>
        <p className="text-sm text-slate-400">
          Configure API Keys for Supabase Database & Auth, Groq AI Vision OCR, and Resend Email alerts.
        </p>
      </div>

      <SetupGuide />
    </div>
  );
}
