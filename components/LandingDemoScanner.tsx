'use client';

import { useState } from 'react';
import { ScanLine, Sparkles, Check, ArrowRight, RefreshCw, UploadCloud, FileText } from 'lucide-react';
import { VisionScanResult } from '@/lib/types';

export default function LandingDemoScanner({ onOpenFullModal }: { onOpenFullModal: () => void }) {
  const [activeSample, setActiveSample] = useState(0);
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState<VisionScanResult | null>(null);

  const sampleReceipts = [
    {
      name: 'Best Buy Electronics Receipt',
      image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&q=80&w=800',
      extracted: {
        title: 'Sony WH-1000XM5 Headphones',
        brand: 'Sony',
        category: 'Electronics',
        retailer: 'Best Buy NYC',
        purchase_date: '2025-09-01',
        warranty_months: 12,
        expiry_date: '2026-09-01',
        serial_number: 'SN-998412-XM5',
        price: 399.99,
        notes: 'Full driver coverage & headband replacement included.',
        confidence: 0.98,
      },
    },
    {
      name: 'Apple Store Receipt',
      image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=800',
      extracted: {
        title: 'MacBook Pro 16" M3 Max',
        brand: 'Apple',
        category: 'Laptops & Computers',
        retailer: 'Apple Store Fifth Ave',
        purchase_date: '2025-11-15',
        warranty_months: 24,
        expiry_date: '2027-11-15',
        serial_number: 'C02G4589MD6R',
        price: 3499.00,
        notes: 'Includes AppleCare+ with drop protection.',
        confidence: 0.99,
      },
    },
    {
      name: 'Home Appliance Receipt',
      image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=800',
      extracted: {
        title: 'Breville Barista Espresso Machine',
        brand: 'Breville',
        category: 'Home Appliances',
        retailer: 'Williams Sonoma',
        purchase_date: '2025-05-12',
        warranty_months: 18,
        expiry_date: '2026-11-12',
        serial_number: 'BES880BSS1BCA1',
        price: 999.95,
        notes: 'Annual pump inspection included in warranty.',
        confidence: 0.96,
      },
    },
  ];

  const triggerScan = (idx: number) => {
    setActiveSample(idx);
    setIsScanning(true);
    setScanResult(null);

    setTimeout(() => {
      setIsScanning(false);
      setScanResult(sampleReceipts[idx].extracted as any);
    }, 1200);
  };

  return (
    <section className="py-20 bg-[#090d16] relative border-t border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Try Groq AI OCR Live</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Interactive Receipt Scanner Demo
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Select a sample receipt below to see Groq Vision parse store details, prices, serial numbers, and expiry dates in real-time.
          </p>
        </div>

        {/* Demo Interface Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left: Sample Receipt Selector */}
          <div className="lg:col-span-5 glass-panel rounded-2xl p-6 border border-slate-800 flex flex-col justify-between space-y-6">
            <div>
              <h3 className="text-base font-bold text-white mb-4 flex items-center gap-2">
                <FileText className="w-4 h-4 text-cyan-400" />
                Select Sample Receipt
              </h3>

              <div className="space-y-3">
                {sampleReceipts.map((sample, idx) => (
                  <button
                    key={idx}
                    onClick={() => triggerScan(idx)}
                    className={`w-full p-4 rounded-xl text-left border transition-all flex items-center justify-between group ${
                      activeSample === idx
                        ? 'bg-cyan-950/40 border-cyan-500/50 text-white shadow-lg shadow-cyan-500/10'
                        : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg overflow-hidden relative bg-slate-800">
                        <img
                          src={sample.image}
                          alt={sample.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                        />
                      </div>
                      <div>
                        <div className="text-xs font-semibold text-white">
                          {sample.extracted.title}
                        </div>
                        <div className="text-[11px] text-slate-400">
                          {sample.extracted.retailer} &bull; ${sample.extracted.price}
                        </div>
                      </div>
                    </div>

                    {activeSample === idx && (
                      <div className="w-6 h-6 rounded-full bg-cyan-500 flex items-center justify-center">
                        <Check className="w-3.5 h-3.5 text-black font-bold" />
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-800">
              <button
                onClick={onOpenFullModal}
                className="w-full py-3.5 rounded-xl font-semibold bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white text-xs shadow-lg shadow-cyan-500/20 transition-all flex items-center justify-center gap-2"
              >
                <UploadCloud className="w-4 h-4" />
                <span>Upload Your Own Receipt</span>
              </button>
            </div>
          </div>

          {/* Right: AI OCR Vision Result Output */}
          <div className="lg:col-span-7 glass-panel rounded-2xl p-6 border border-slate-800 flex flex-col justify-between relative overflow-hidden min-h-[420px]">
            {isScanning ? (
              <div className="absolute inset-0 bg-[#090d16]/90 backdrop-blur-sm z-20 flex flex-col items-center justify-center space-y-4">
                <div className="w-12 h-12 rounded-full border-2 border-cyan-500 border-t-transparent animate-spin" />
                <div className="text-sm font-semibold text-cyan-400 flex items-center gap-2">
                  <ScanLine className="w-4 h-4 animate-pulse" />
                  Groq Vision AI Processing Image...
                </div>
                <p className="text-xs text-slate-500">Extracting SKU, Warranty Expiry, and Serial Numbers</p>
              </div>
            ) : null}

            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-4">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping" />
                <span className="text-xs font-bold text-white tracking-wide">
                  Structured AI Extraction Payload
                </span>
              </div>
              <span className="px-2.5 py-1 rounded bg-slate-800 text-[11px] font-mono text-cyan-400">
                Confidence: {(scanResult?.confidence || 0.98) * 100}%
              </span>
            </div>

            {/* Extracted Fields Grid */}
            <div className="space-y-4 flex-1">
              <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">
                      Product Name
                    </span>
                    <h3 className="text-lg font-bold text-white">
                      {scanResult?.title || sampleReceipts[0].extracted.title}
                    </h3>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider block">
                      Price
                    </span>
                    <span className="text-lg font-extrabold text-cyan-400">
                      ${scanResult?.price || sampleReceipts[0].extracted.price}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-3 border-t border-slate-800/80 text-xs">
                  <div>
                    <span className="text-slate-500 text-[10px] block uppercase font-bold">Brand</span>
                    <span className="text-slate-200 font-semibold">{scanResult?.brand || sampleReceipts[0].extracted.brand}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 text-[10px] block uppercase font-bold">Category</span>
                    <span className="text-slate-200 font-semibold">{scanResult?.category || sampleReceipts[0].extracted.category}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 text-[10px] block uppercase font-bold">Purchase Date</span>
                    <span className="text-slate-200 font-semibold">{scanResult?.purchase_date || sampleReceipts[0].extracted.purchase_date}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 text-[10px] block uppercase font-bold">Expiry Date</span>
                    <span className="text-emerald-400 font-bold">{scanResult?.expiry_date || sampleReceipts[0].extracted.expiry_date}</span>
                  </div>
                </div>

                <div className="pt-2 text-xs">
                  <span className="text-slate-500 text-[10px] block uppercase font-bold">Serial Number</span>
                  <span className="font-mono text-cyan-300 font-semibold">{scanResult?.serial_number || sampleReceipts[0].extracted.serial_number}</span>
                </div>
              </div>
            </div>

            {/* Footer status */}
            <div className="pt-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
              <span>Auto-saved to Supabase PostgreSQL &bull; Resend Notification Ready</span>
              <button
                onClick={onOpenFullModal}
                className="text-cyan-400 hover:text-cyan-300 font-semibold flex items-center gap-1"
              >
                <span>Save to Vault</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
