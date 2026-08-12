'use client';

import { useState } from 'react';
import { DollarSign, ShieldAlert, Sparkles, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function LandingCalculator() {
  const [deviceCount, setDeviceCount] = useState(8);
  const [avgValue, setAvgValue] = useState(450);

  const totalValue = deviceCount * avgValue;
  const estimatedLostClaims = Math.round(totalValue * 0.18); // ~18% average unclaimed warranty value

  return (
    <section className="py-20 bg-[#070a11] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="glass-panel rounded-3xl p-8 sm:p-12 border border-slate-800 relative overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Col: Inputs */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold">
                <DollarSign className="w-3.5 h-3.5" />
                <span>Interactive Savings Calculator</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                How Much Money Are Unclaimed Warranties Costing You?
              </h2>

              <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
                The average household loses $800+ annually simply because they misplaced their receipt or forgot the expiration window.
              </p>

              {/* Slider 1: Number of Products */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-slate-300">Total Tech & Household Items</span>
                  <span className="text-cyan-400 font-mono">{deviceCount} Items</span>
                </div>
                <input
                  type="range"
                  min="2"
                  max="30"
                  value={deviceCount}
                  onChange={(e) => setDeviceCount(Number(e.target.value))}
                  className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
                />
              </div>

              {/* Slider 2: Average Item Value */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-slate-300">Average Purchase Value</span>
                  <span className="text-cyan-400 font-mono">${avgValue} / item</span>
                </div>
                <input
                  type="range"
                  min="100"
                  max="2500"
                  step="50"
                  value={avgValue}
                  onChange={(e) => setAvgValue(Number(e.target.value))}
                  className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400"
                />
              </div>
            </div>

            {/* Right Col: Output Result Card */}
            <div className="lg:col-span-6 bg-slate-900/90 rounded-2xl p-8 border border-slate-800 space-y-6 text-center lg:text-left">
              <div className="space-y-2">
                <span className="text-xs uppercase font-bold text-slate-500 tracking-wider">
                  Total Protected Asset Value
                </span>
                <div className="text-4xl sm:text-5xl font-black text-white">
                  ${totalValue.toLocaleString()}
                </div>
              </div>

              <div className="p-4 rounded-xl bg-red-950/20 border border-red-500/20 text-red-300 space-y-1">
                <div className="text-xs font-semibold flex items-center justify-center lg:justify-start gap-1.5">
                  <ShieldAlert className="w-4 h-4 text-red-400" />
                  Estimated Annual Loss Without Tracking
                </div>
                <div className="text-3xl font-extrabold text-red-400 font-mono">
                  ${estimatedLostClaims.toLocaleString()}
                </div>
                <p className="text-[11px] text-red-300/80">
                  Based on expired repairs, lost receipts, and uncollected replacement claims.
                </p>
              </div>

              <Link
                href="/signup"
                className="w-full py-4 rounded-xl font-bold bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white text-sm shadow-xl shadow-cyan-500/20 transition-all flex items-center justify-center gap-2 group"
              >
                <Sparkles className="w-4 h-4 text-cyan-200" />
                <span>Protect All Your Items Free Now</span>
                <ArrowRight className="w-4 h-4 text-cyan-200 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
