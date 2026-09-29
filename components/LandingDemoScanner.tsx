'use client';

import { useState } from 'react';
import {
  ScanLine,
  Sparkles,
  Check,
  ArrowRight,
  UploadCloud,
  FileText,
  CalendarDays,
  ShieldCheck,
  WandSparkles,
} from 'lucide-react';
import { VisionScanResult } from '@/lib/types';

export default function LandingDemoScanner({
  onOpenFullModal,
}: {
  onOpenFullModal: () => void;
}) {
  const [activeSample, setActiveSample] = useState(0);
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState<VisionScanResult | null>(null);

  const sampleReceipts = [
    {
      name: 'Best Buy Electronics Receipt',
      image:
        'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&q=80&w=800',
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
      image:
        'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=800',
      extracted: {
        title: 'MacBook Pro 16" M3 Max',
        brand: 'Apple',
        category: 'Laptops & Computers',
        retailer: 'Apple Store Fifth Ave',
        purchase_date: '2025-11-15',
        warranty_months: 24,
        expiry_date: '2027-11-15',
        serial_number: 'C02G4589MD6R',
        price: 3499.0,
        notes: 'Includes AppleCare+ with drop protection.',
        confidence: 0.99,
      },
    },
    {
      name: 'Home Appliance Receipt',
      image:
        'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=800',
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

  const currentResult =
    scanResult || sampleReceipts[activeSample].extracted;

  return (
    <section className="relative overflow-hidden border-y border-[#DCE3D6] bg-[#F4F1E7] py-24">

      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-40 top-20 h-[450px] w-[450px] rounded-full bg-[#DCE7D6] opacity-50 blur-[110px]" />

      <div className="pointer-events-none absolute -right-40 bottom-0 h-[450px] w-[450px] rounded-full bg-[#E8E0CE] opacity-60 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">

        {/* Section heading */}
        <div className="mx-auto mb-14 max-w-3xl space-y-5 text-center">

          <div className="inline-flex items-center gap-2 rounded-full border border-[#CBD8C5] bg-[#E8EFE3] px-4 py-2 text-xs font-semibold text-[#5E7358]">
            <WandSparkles className="h-3.5 w-3.5" />
            <span>AI-Powered Warranty Scanner</span>
          </div>

          <h2 className="text-3xl font-extrabold tracking-tight text-[#29382D] sm:text-5xl">
            See how WarrantyWise
            <span className="text-[#71866B]"> does the work.</span>
          </h2>

          <p className="mx-auto max-w-2xl text-base leading-7 text-[#718074] sm:text-lg">
            Upload a receipt or warranty document and let AI identify the
            important details for you — including the product, purchase date,
            warranty period, and expiry date.
          </p>

        </div>

        {/* Demo Interface */}
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">

          {/* LEFT: Samples */}
          <div className="flex flex-col justify-between rounded-3xl border border-[#D9E1D5] bg-[#FFFDF7] p-6 shadow-[0_15px_50px_rgba(70,85,67,0.08)] lg:col-span-5">

            <div>

              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E7EEE2]">
                  <FileText className="h-5 w-5 text-[#667C61]" />
                </div>

                <div>
                  <h3 className="text-sm font-bold text-[#3A4A3A]">
                    Try a sample
                  </h3>

                  <p className="text-[10px] text-[#899389]">
                    Select a document to see AI extraction
                  </p>
                </div>
              </div>

              <div className="space-y-3">

                {sampleReceipts.map((sample, idx) => (
                  <button
                    key={idx}
                    onClick={() => triggerScan(idx)}
                    className={`group flex w-full items-center justify-between rounded-2xl border p-4 text-left transition-all duration-300 ${
                      activeSample === idx
                        ? 'border-[#BFCFB8] bg-[#EAF0E6] shadow-sm'
                        : 'border-[#E2E6DD] bg-[#FAF9F3] hover:border-[#C8D5C2] hover:bg-[#F5F7F0]'
                    }`}
                  >

                    <div className="flex items-center gap-3">

                      <div className="relative h-11 w-11 overflow-hidden rounded-xl bg-[#E7ECE3]">
                        <img
                          src={sample.image}
                          alt={sample.name}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>

                      <div>
                        <div className="text-xs font-bold text-[#465546]">
                          {sample.extracted.title}
                        </div>

                        <div className="mt-1 text-[10px] text-[#899389]">
                          {sample.extracted.retailer} • $
                          {sample.extracted.price}
                        </div>
                      </div>

                    </div>

                    {activeSample === idx && (
                      <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#71866B]">
                        <Check className="h-3.5 w-3.5 text-white" />
                      </div>
                    )}

                  </button>
                ))}

              </div>

            </div>

            {/* Upload */}
            <div className="mt-6 border-t border-[#E1E5DC] pt-5">

              <button
                onClick={onOpenFullModal}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#71866B] py-3.5 text-xs font-bold text-white shadow-md shadow-[#71866B]/15 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#60755A] hover:shadow-lg"
              >
                <UploadCloud className="h-4 w-4" />
                <span>Upload Your Own Warranty</span>
              </button>

              <p className="mt-2 text-center text-[10px] text-[#929A90]">
                Scan invoices, receipts or warranty cards
              </p>

            </div>

          </div>

          {/* RIGHT: Result */}
          <div className="relative flex min-h-[460px] flex-col justify-between overflow-hidden rounded-3xl border border-[#D9E1D5] bg-[#FFFDF7] p-6 shadow-[0_15px_50px_rgba(70,85,67,0.08)] lg:col-span-7">

            {/* Scanning overlay */}
            {isScanning && (
              <div className="absolute inset-0 z-20 flex flex-col items-center justify-center space-y-4 bg-[#FFFDF7]/90 backdrop-blur-md">

                <div className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#71866B] border-t-transparent animate-spin">
                  <ScanLine className="h-5 w-5 text-[#71866B]" />
                </div>

                <div className="flex items-center gap-2 text-sm font-bold text-[#52694F]">
                  <Sparkles className="h-4 w-4 animate-pulse" />
                  AI is reading your document...
                </div>

                <p className="text-xs text-[#8A9588]">
                  Extracting warranty and product information
                </p>

              </div>
            )}

            {/* Result Header */}
            <div className="mb-5 flex items-center justify-between border-b border-[#E1E5DC] pb-4">

              <div className="flex items-center gap-3">

                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#E7EEE2]">
                  <ScanLine className="h-4 w-4 text-[#667C61]" />
                </div>

                <div>
                  <p className="text-xs font-bold text-[#3E4E3E]">
                    AI Scan Result
                  </p>

                  <p className="text-[10px] text-[#929A90]">
                    Information detected from document
                  </p>
                </div>

              </div>

              <span className="rounded-full border border-[#D4DFCE] bg-[#EDF2E9] px-3 py-1 text-[10px] font-bold text-[#61765B]">
                {Math.round((currentResult.confidence || 0.98) * 100)}% confidence
              </span>

            </div>

            {/* Product */}
            <div className="space-y-4">

              <div className="rounded-2xl border border-[#E0E5DC] bg-[#F7F6EF] p-5">

                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">

                  <div>
                    <span className="text-[9px] font-bold uppercase tracking-widest text-[#929A90]">
                      Product
                    </span>

                    <h3 className="mt-1 text-xl font-bold text-[#344536]">
                      {currentResult.title}
                    </h3>
                  </div>

                  <div className="rounded-xl bg-[#E7EEE2] px-3 py-2 text-right">
                    <span className="block text-[9px] font-bold uppercase tracking-wider text-[#899389]">
                      Price
                    </span>

                    <span className="text-base font-extrabold text-[#61765B]">
                      ${currentResult.price}
                    </span>
                  </div>

                </div>

                {/* Fields */}
                <div className="mt-5 grid grid-cols-2 gap-4 border-t border-[#DEE4D9] pt-4 sm:grid-cols-4">

                  <InfoField
                    label="Brand"
                    value={currentResult.brand}
                  />

                  <InfoField
                    label="Category"
                    value={currentResult.category}
                  />

                  <InfoField
                    label="Purchase Date"
                    value={currentResult.purchase_date}
                  />

                  <InfoField
                    label="Warranty Expires"
                    value={currentResult.expiry_date}
                    highlight
                  />

                </div>

                {/* Serial */}
                <div className="mt-5 border-t border-[#DEE4D9] pt-4">

                  <span className="text-[9px] font-bold uppercase tracking-wider text-[#929A90]">
                    Serial Number
                  </span>

                  <p className="mt-1 font-mono text-xs font-bold text-[#5E7358]">
                    {currentResult.serial_number}
                  </p>

                </div>

              </div>

              {/* Warranty status */}
              <div className="flex items-center gap-3 rounded-2xl border border-[#D5E0D0] bg-[#EDF3E9] p-4">

                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#DCE7D6]">
                  <ShieldCheck className="h-5 w-5 text-[#61775B]" />
                </div>

                <div>
                  <p className="text-xs font-bold text-[#455645]">
                    Warranty information detected
                  </p>

                  <p className="mt-1 text-[10px] text-[#7D897C]">
                    You can review the information before saving it to your
                    digital warranty vault.
                  </p>
                </div>

              </div>

            </div>

            {/* Footer */}
            <div className="mt-6 flex flex-col gap-3 border-t border-[#E1E5DC] pt-5 sm:flex-row sm:items-center sm:justify-between">

              <span className="text-[10px] text-[#8A9489]">
                AI extraction • Ready to save securely
              </span>

              <button
                onClick={onOpenFullModal}
                className="flex items-center justify-center gap-1.5 text-xs font-bold text-[#61765B] transition-colors hover:text-[#455B42]"
              >
                <span>Save to Warranty Vault</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

function InfoField({
  label,
  value,
  highlight = false,
}: {
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <div>
      <span className="block text-[9px] font-bold uppercase tracking-wider text-[#929A90]">
        {label}
      </span>

      <span
        className={`mt-1 block text-xs font-semibold ${
          highlight ? 'text-[#61765B]' : 'text-[#526052]'
        }`}
      >
        {value}
      </span>
    </div>
  );
}