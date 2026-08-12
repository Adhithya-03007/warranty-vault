'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Sparkles, ShieldCheck, Zap, ArrowRight, CheckCircle2, ScanLine, FileText, Mail, Lock } from 'lucide-react';

interface LandingHeroProps {
  onOpenScanModal: () => void;
}

export default function LandingHero({ onOpenScanModal }: LandingHeroProps) {
  return (
    <div className="relative min-h-[90vh] flex items-center justify-center pt-24 pb-16 overflow-hidden">
      {/* Background Ambient Glow Gradients */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Hero Content */}
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            {/* Pill Tag */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold tracking-wide"
            >
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              <span>Next-Gen Groq Vision AI & Supabase Engine</span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight leading-[1.15]"
            >
              Never Let Another Warranty Expire.{' '}
              <span className="text-gradient-cyan">Scan & Safeguard</span> Every Claim.
            </motion.h1>

            {/* Subheading */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-slate-400 text-lg sm:text-xl max-w-2xl leading-relaxed"
            >
              Upload or take a photo of any receipt. Our <strong>Groq Vision AI</strong> instantly extracts product names, serial numbers, and expiry dates—saving everything safely in <strong>Supabase</strong> with automated <strong>Resend</strong> email alerts.
            </motion.p>

            {/* CTA Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2"
            >
              <button
                onClick={onOpenScanModal}
                className="w-full sm:w-auto px-7 py-4 rounded-xl text-base font-bold bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white shadow-xl shadow-cyan-500/25 hover:shadow-cyan-500/40 transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-3 group"
              >
                <ScanLine className="w-5 h-5 text-cyan-200 group-hover:scale-110 transition-transform" />
                <span>Scan Receipt with Groq AI</span>
                <ArrowRight className="w-4 h-4 text-cyan-200 group-hover:translate-x-1 transition-transform" />
              </button>

              <Link
                href="/dashboard"
                className="w-full sm:w-auto px-7 py-4 rounded-xl text-base font-semibold bg-slate-900/90 hover:bg-slate-800 text-slate-200 border border-slate-800 hover:border-slate-700 transition-all flex items-center justify-center gap-2"
              >
                <span>View Dashboard</span>
              </Link>
            </motion.div>

            {/* Key Value Checks */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-6 pt-4 text-xs text-slate-400 font-medium"
            >
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Supabase Protected RLS</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                <span>Resend Expiry Emails</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-blue-400" />
                <span>Recharts Visual Analytics</span>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Dynamic Interactive UI Mockup */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5 relative"
          >
            {/* Decorative Glow Ring */}
            <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-3xl blur-xl opacity-30 animate-pulse-glow" />

            {/* Main Interactive Card */}
            <div className="relative glass-panel rounded-2xl p-6 border border-slate-700/60 shadow-2xl space-y-6">
              
              {/* Card Header */}
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-amber-500" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500" />
                  <span className="text-xs font-mono text-slate-400 ml-2">Groq-Vision-OCR.json</span>
                </div>
                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-emerald-500/10 text-emerald-400 text-[11px] font-semibold border border-emerald-500/20">
                  <Zap className="w-3 h-3" />
                  <span>99.4% Accuracy</span>
                </div>
              </div>

              {/* Sample Product Extraction Preview */}
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 space-y-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-cyan-400 tracking-wider">
                        AI Detected Product
                      </span>
                      <h3 className="text-base font-bold text-white mt-0.5">
                        Apple MacBook Pro 16" M3 Max
                      </h3>
                      <p className="text-xs text-slate-400">Purchased at Apple Store Fifth Ave</p>
                    </div>
                    <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
                      $3,499.00
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 pt-2 text-xs border-t border-slate-800/80">
                    <div>
                      <span className="text-slate-500 block text-[10px]">SERIAL NUMBER</span>
                      <span className="font-mono text-slate-300 font-semibold">C02G4589MD6R</span>
                    </div>
                    <div>
                      <span className="text-slate-500 block text-[10px]">WARRANTY EXPIRY</span>
                      <span className="text-emerald-400 font-semibold">Nov 15, 2027 (24 Mos)</span>
                    </div>
                  </div>
                </div>

                {/* Animated Status Bar */}
                <div className="p-3 rounded-xl bg-cyan-950/30 border border-cyan-500/20 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-cyan-400 animate-bounce" />
                    <span className="text-slate-300">Resend Email Alert Scheduled</span>
                  </div>
                  <span className="text-[10px] text-cyan-400 font-mono">30 Days Before</span>
                </div>
              </div>

              {/* Action Bar */}
              <button
                onClick={onOpenScanModal}
                className="w-full py-3 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition-all flex items-center justify-center gap-2 group"
              >
                <ScanLine className="w-4 h-4 text-cyan-400 group-hover:rotate-12 transition-transform" />
                <span>Test Groq AI Vision Scanner Live</span>
              </button>
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
}
