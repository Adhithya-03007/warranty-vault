'use client';

import { useState } from 'react';
import {
  DollarSign,
  ShieldAlert,
  Sparkles,
  ArrowRight,
  Package,
  IndianRupee,
} from 'lucide-react';
import Link from 'next/link';

export default function LandingCalculator() {
  const [deviceCount, setDeviceCount] = useState(8);
  const [avgValue, setAvgValue] = useState(450);

  const totalValue = deviceCount * avgValue;
  const estimatedLostClaims = Math.round(totalValue * 0.18);

  return (
    <section className="py-20 sm:py-24 bg-[#F7F4EA] relative overflow-hidden">
      {/* Soft decorative background */}
      <div className="absolute top-10 left-10 w-64 h-64 bg-[#DCE7D6] rounded-full blur-3xl opacity-50" />
      <div className="absolute bottom-0 right-10 w-80 h-80 bg-[#E9E3D4] rounded-full blur-3xl opacity-60" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="bg-[#FFFDF7] rounded-[2rem] border border-[#DCE3D6] shadow-[0_20px_60px_rgba(82,105,79,0.10)] overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12">

            {/* Left: Calculator controls */}
            <div className="lg:col-span-7 p-8 sm:p-12 lg:p-14">

              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E5ECE0] border border-[#CFDCC9] text-[#52694F] text-xs font-bold">
                <DollarSign className="w-3.5 h-3.5" />
                <span>Warranty Value Calculator</span>
              </div>

              {/* Heading */}
              <div className="mt-6 space-y-4">
                <h2 className="text-3xl sm:text-4xl font-extrabold text-[#29382D] tracking-tight leading-tight">
                  See how much value your warranties can protect.
                </h2>

                <p className="text-[#6F7B70] text-sm sm:text-base leading-relaxed max-w-xl">
                  Add the number of products you own and their average purchase
                  value. WarrantyWise estimates the total value you're keeping
                  organized and protected.
                </p>
              </div>

              {/* Controls */}
              <div className="mt-10 space-y-8">

                {/* Product count */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-[#E7EEE2] flex items-center justify-center">
                        <Package className="w-4 h-4 text-[#52694F]" />
                      </div>

                      <span className="text-sm font-bold text-[#3C493F]">
                        Products & Household Items
                      </span>
                    </div>

                    <span className="text-sm font-bold text-[#52694F]">
                      {deviceCount} items
                    </span>
                  </div>

                  <input
                    type="range"
                    min="2"
                    max="30"
                    value={deviceCount}
                    onChange={(e) =>
                      setDeviceCount(Number(e.target.value))
                    }
                    className="w-full h-2 rounded-full appearance-none cursor-pointer accent-[#71866B] bg-[#DCE3D6]"
                  />

                  <div className="flex justify-between text-[11px] text-[#8A948B]">
                    <span>2 items</span>
                    <span>30 items</span>
                  </div>
                </div>

                {/* Average value */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-[#E7EEE2] flex items-center justify-center">
                        <IndianRupee className="w-4 h-4 text-[#52694F]" />
                      </div>

                      <span className="text-sm font-bold text-[#3C493F]">
                        Average Purchase Value
                      </span>
                    </div>

                    <span className="text-sm font-bold text-[#52694F]">
                      ₹{avgValue.toLocaleString()} / item
                    </span>
                  </div>

                  <input
                    type="range"
                    min="100"
                    max="2500"
                    step="50"
                    value={avgValue}
                    onChange={(e) =>
                      setAvgValue(Number(e.target.value))
                    }
                    className="w-full h-2 rounded-full appearance-none cursor-pointer accent-[#71866B] bg-[#DCE3D6]"
                  />

                  <div className="flex justify-between text-[11px] text-[#8A948B]">
                    <span>₹100</span>
                    <span>₹2,500</span>
                  </div>
                </div>

              </div>
            </div>

            {/* Right: Results */}
            <div className="lg:col-span-5 bg-[#EEF2E9] border-t lg:border-t-0 lg:border-l border-[#DCE3D6] p-8 sm:p-10 lg:p-12 flex flex-col justify-center">

              {/* Total value */}
              <div className="space-y-2">
                <span className="text-xs uppercase font-bold text-[#7B877D] tracking-wider">
                  Total Warranty Value
                </span>

                <div className="text-4xl sm:text-5xl font-black text-[#29382D] tracking-tight">
                  ₹{totalValue.toLocaleString()}
                </div>

                <p className="text-xs text-[#7B877D]">
                  Across {deviceCount} products
                </p>
              </div>

              {/* Estimated loss */}
              <div className="mt-7 p-5 rounded-2xl bg-[#FFFDF7] border border-[#D7DFD2]">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#F3E7DF] flex items-center justify-center shrink-0">
                    <ShieldAlert className="w-4 h-4 text-[#9A6855]" />
                  </div>

                  <div className="space-y-1">
                    <div className="text-xs font-bold text-[#526057]">
                      Estimated Unclaimed Value
                    </div>

                    <div className="text-2xl font-extrabold text-[#8E6251]">
                      ₹{estimatedLostClaims.toLocaleString()}
                    </div>

                    <p className="text-[11px] text-[#7D8780] leading-relaxed">
                      An illustrative estimate based on 18% of your total
                      warranty value. Actual savings may vary.
                    </p>
                  </div>
                </div>
              </div>

              {/* CTA */}
              <Link
                href="/signup"
                className="mt-6 w-full py-4 px-5 rounded-xl font-bold bg-[#52694F] hover:bg-[#43583F] text-white text-sm shadow-lg shadow-[#52694F]/15 transition-all flex items-center justify-center gap-2 group"
              >
                <Sparkles className="w-4 h-4 text-[#DCE7D6]" />

                <span>Start Protecting Your Warranties</span>

                <ArrowRight className="w-4 h-4 text-[#DCE7D6] group-hover:translate-x-1 transition-transform" />
              </Link>

              <p className="mt-4 text-center text-[11px] text-[#7D877F]">
                Free to get started · Secure digital warranty storage
              </p>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
}