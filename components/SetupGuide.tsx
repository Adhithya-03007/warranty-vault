'use client';

import { useState, useEffect } from 'react';
import { Database, Key, ShieldCheck, Copy, Check, ExternalLink, Sparkles, Mail, Lock, RefreshCw } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';

export default function SetupGuide() {
  const [copiedSql, setCopiedSql] = useState(false);
  const [supabaseUrl, setSupabaseUrl] = useState('');
  const [supabaseKey, setSupabaseKey] = useState('');
  const [groqKey, setGroqKey] = useState('');
  const [resendKey, setResendKey] = useState('');
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [dbStatus, setDbStatus] = useState<'checking' | 'connected' | 'fallback'>('checking');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setSupabaseUrl(localStorage.getItem('wv_supabase_url') || process.env.NEXT_PUBLIC_SUPABASE_URL || '');
      setSupabaseKey(localStorage.getItem('wv_supabase_key') || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '');
      setGroqKey(localStorage.getItem('wv_groq_api_key') || process.env.GROQ_API_KEY || '');
      setResendKey(localStorage.getItem('wv_resend_api_key') || process.env.RESEND_API_KEY || '');
    }

    checkSupabaseConnection();
  }, []);

  const checkSupabaseConnection = async () => {
    setDbStatus('checking');
    try {
      const supabase = createClient();
      const { data, error } = await supabase.from('warranties').select('id').limit(1);
      if (!error) {
        setDbStatus('connected');
      } else {
        setDbStatus('fallback');
      }
    } catch {
      setDbStatus('fallback');
    }
  };

  const sqlCode = `-- Run in Supabase SQL Editor:
create table if not exists public.warranties (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  title text not null,
  brand text,
  category text default 'Electronics',
  retailer text,
  purchase_date date not null,
  warranty_months integer default 12,
  expiry_date date not null,
  serial_number text,
  price numeric(10,2) default 0.00,
  receipt_url text,
  notes text,
  status text check (status in ('active', 'expiring_soon', 'expired')) default 'active',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table public.warranties enable row level security;
create policy "Users manage own warranties" on public.warranties for all using (auth.uid() = user_id);
`;

  const copySql = () => {
    navigator.clipboard.writeText(sqlCode);
    setCopiedSql(true);
    setTimeout(() => setCopiedSql(false), 2000);
  };

  const handleSaveKeys = (e: React.FormEvent) => {
    e.preventDefault();
    if (typeof window !== 'undefined') {
      localStorage.setItem('wv_supabase_url', supabaseUrl);
      localStorage.setItem('wv_supabase_key', supabaseKey);
      localStorage.setItem('wv_groq_api_key', groqKey);
      localStorage.setItem('wv_resend_api_key', resendKey);
    }
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
    checkSupabaseConnection();
  };

  return (
    <div className="space-y-8">
      
      {/* Live Status Card */}
      <div className="glass-panel rounded-2xl p-6 border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
            <Database className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white">Supabase Connection Status</h3>
            <p className="text-xs text-slate-400">Database & RLS auth query health check</p>
          </div>
        </div>

        {dbStatus === 'checking' && (
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <RefreshCw className="w-4 h-4 animate-spin text-cyan-400" />
            <span>Verifying connection...</span>
          </div>
        )}
        {dbStatus === 'connected' && (
          <div className="px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span>Connected to Live Supabase DB</span>
          </div>
        )}
        {dbStatus === 'fallback' && (
          <div className="px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-bold flex items-center gap-2">
            <span>Running in Stateful Demo Engine</span>
          </div>
        )}
      </div>

      {/* Form: Key Configurator */}
      <div className="glass-panel rounded-2xl p-6 sm:p-8 border border-slate-800 space-y-6">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-2">
            <Key className="w-5 h-5 text-cyan-400" />
            <h3 className="text-lg font-bold text-white">API Keys & Credentials Setup</h3>
          </div>
          {savedSuccess && (
            <span className="px-3 py-1 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold">
              Keys Saved Successfully!
            </span>
          )}
        </div>

        <form onSubmit={handleSaveKeys} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1 flex items-center gap-1.5">
                <Database className="w-3.5 h-3.5 text-cyan-400" />
                NEXT_PUBLIC_SUPABASE_URL
              </label>
              <input
                type="text"
                value={supabaseUrl}
                onChange={(e) => setSupabaseUrl(e.target.value)}
                placeholder="https://xyz.supabase.co"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm focus:outline-none focus:border-cyan-500 font-mono"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1 flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-cyan-400" />
                NEXT_PUBLIC_SUPABASE_ANON_KEY
              </label>
              <input
                type="password"
                value={supabaseKey}
                onChange={(e) => setSupabaseKey(e.target.value)}
                placeholder="eyJhbGciOi..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm focus:outline-none focus:border-cyan-500 font-mono"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                GROQ_API_KEY (Vision Llama 3.2)
              </label>
              <input
                type="password"
                value={groqKey}
                onChange={(e) => setGroqKey(e.target.value)}
                placeholder="gsk_..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm focus:outline-none focus:border-cyan-500 font-mono"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1 flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-cyan-400" />
                RESEND_API_KEY (Email Alerts)
              </label>
              <input
                type="password"
                value={resendKey}
                onChange={(e) => setResendKey(e.target.value)}
                placeholder="re_..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm focus:outline-none focus:border-cyan-500 font-mono"
              />
            </div>

          </div>

          <div className="pt-2 flex justify-end">
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl font-bold bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white text-xs shadow-lg shadow-cyan-500/20 transition-all flex items-center gap-2"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Save Credentials</span>
            </button>
          </div>
        </form>
      </div>

      {/* SQL Migration Script Box */}
      <div className="glass-panel rounded-2xl p-6 border border-slate-800 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Database className="w-4 h-4 text-cyan-400" />
              Supabase SQL Migration Script
            </h3>
            <p className="text-xs text-slate-400">Copy & paste into your Supabase SQL Editor</p>
          </div>

          <button
            onClick={copySql}
            className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 flex items-center gap-2 transition-all"
          >
            {copiedSql ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-cyan-400" />}
            <span>{copiedSql ? 'Copied!' : 'Copy SQL'}</span>
          </button>
        </div>

        <pre className="p-4 rounded-xl bg-slate-950 border border-slate-900 text-xs text-slate-300 font-mono overflow-x-auto max-h-48 scrollbar-thin">
          <code>{sqlCode}</code>
        </pre>
      </div>

    </div>
  );
}
