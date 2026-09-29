'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Sparkles,
  ArrowRight,
  CheckCircle2,
  ScanLine,
  FileText,
  Mail,
  ShieldCheck,
  CalendarDays,
} from 'lucide-react';

interface LandingHeroProps {
  onOpenScanModal: () => void;
}

export default function LandingHero({
  onOpenScanModal,
}: LandingHeroProps) {
  return (
    <div className="relative min-h-[90vh] overflow-hidden bg-[#F7F4EA] pt-24 pb-16 text-[#304336]">

      {/* Soft background decoration */}
      <div className="pointer-events-none absolute -left-40 top-20 h-[450px] w-[450px] rounded-full bg-[#DCE6D5] opacity-60 blur-[100px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-[500px] w-[500px] rounded-full bg-[#E8E1CF] opacity-70 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12">

          {/* LEFT SIDE */}
          <div className="space-y-7 text-center lg:col-span-7 lg:text-left">

            {/* Small badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full border border-[#C7D5C0] bg-[#E9EFE4] px-4 py-2 text-xs font-semibold tracking-wide text-[#52694F]"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Smart Warranty Management</span>
            </motion.div>

            {/* Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl font-extrabold leading-[1.08] tracking-tight text-[#29382D] sm:text-6xl lg:text-[64px]"
            >
              Your warranties,
              <br />

              <span className="text-[#71866B]">
                safely stored.
              </span>

              <br />

              <span className="text-[#29382D]">
                Never forgotten.
              </span>
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mx-auto max-w-2xl text-base leading-7 text-[#68756A] sm:text-lg lg:mx-0"
            >
              Store your warranty cards, invoices and product information
              digitally in one secure place. Let WarrantyWise track your
              expiry dates and remind you before your warranty runs out.
            </motion.p>

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col items-center justify-center gap-3 pt-2 sm:flex-row lg:justify-start"
            >
              <button
                onClick={onOpenScanModal}
                className="group flex w-full items-center justify-center gap-3 rounded-xl bg-[#71866B] px-7 py-4 text-sm font-bold text-white shadow-lg shadow-[#71866B]/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#5F745A] hover:shadow-xl sm:w-auto"
              >
                <ScanLine className="h-5 w-5 transition-transform group-hover:scale-110" />

                <span>Scan Your Warranty</span>

                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>

              <Link
                href="/dashboard"
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#D7DED1] bg-[#FFFDF7] px-7 py-4 text-sm font-semibold text-[#465746] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#B9C8B2] hover:bg-white sm:w-auto"
              >
                View Dashboard
              </Link>
            </motion.div>

            {/* Trust points */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 pt-3 text-xs font-medium text-[#718074] lg:justify-start"
            >
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#71866B]" />
                <span>Secure Cloud Storage</span>
              </div>

              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#71866B]" />
                <span>Smart Expiry Alerts</span>
              </div>

              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-[#71866B]" />
                <span>AI Document Scanner</span>
              </div>
            </motion.div>
          </div>

          {/* RIGHT SIDE */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative lg:col-span-5"
          >

            {/* Soft decorative background */}
            <div className="absolute -inset-5 rounded-[2rem] bg-[#DCE6D5]/50 blur-2xl" />

            {/* Main warranty card */}
            <div className="relative overflow-hidden rounded-[2rem] border border-[#D9E0D4] bg-[#FFFDF7] p-6 shadow-[0_25px_70px_rgba(70,85,67,0.12)]">

              {/* Top bar */}
              <div className="mb-6 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#E4EBDD]">
                    <ShieldCheck className="h-5 w-5 text-[#61765C]" />
                  </div>

                  <div>
                    <p className="text-sm font-bold text-[#344536]">
                      WarrantyWise
                    </p>
                    <p className="text-[10px] text-[#8A9589]">
                      Digital Warranty Vault
                    </p>
                  </div>
                </div>

                <div className="rounded-full bg-[#E9EFE4] px-3 py-1 text-[10px] font-semibold text-[#60745B]">
                  Active
                </div>
              </div>

              {/* Product card */}
              <div className="rounded-2xl border border-[#E0E5DC] bg-[#F8F6EE] p-5">

                <div className="mb-5 flex items-start justify-between gap-4">
                  <div>
                    <p className="mb-1 text-[10px] font-bold uppercase tracking-wider text-[#879383]">
                      Protected Product
                    </p>

                    <h3 className="text-lg font-bold text-[#344536]">
                      Apple MacBook Pro
                    </h3>

                    <p className="mt-1 text-xs text-[#7B867B]">
                      16-inch • M3 Max
                    </p>
                  </div>

                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E1E9DC]">
                    <ShieldCheck className="h-5 w-5 text-[#657B60]" />
                  </div>
                </div>

                {/* Warranty information */}
                <div className="grid grid-cols-2 gap-3 border-t border-[#DEE4D9] pt-4">

                  <div>
                    <div className="mb-1 flex items-center gap-1.5">
                      <CalendarDays className="h-3.5 w-3.5 text-[#849180]" />
                      <span className="text-[9px] font-bold uppercase tracking-wider text-[#929B91]">
                        Warranty Expires
                      </span>
                    </div>

                    <p className="text-sm font-bold text-[#455844]">
                      Nov 15, 2027
                    </p>
                  </div>

                  <div>
                    <div className="mb-1">
                      <span className="text-[9px] font-bold uppercase tracking-wider text-[#929B91]">
                        Time Remaining
                      </span>
                    </div>

                    <p className="text-sm font-bold text-[#71866B]">
                      14 months
                    </p>
                  </div>

                </div>
              </div>

              {/* Reminder */}
              <div className="mt-4 flex items-center gap-3 rounded-xl border border-[#D7E1D1] bg-[#EDF2E9] p-3.5">

                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#DCE7D6]">
                  <Mail className="h-4 w-4 text-[#61775B]" />
                </div>

                <div className="min-w-0">
                  <p className="text-xs font-bold text-[#465844]">
                    Warranty reminder
                  </p>

                  <p className="mt-0.5 text-[10px] text-[#7A8778]">
                    We'll remind you before your warranty expires.
                  </p>
                </div>

                <div className="ml-auto shrink-0 rounded-full bg-[#71866B] px-2 py-1 text-[9px] font-bold text-white">
                  3 Months
                </div>
              </div>

              {/* Documents */}
              <div className="mt-5">
                <div className="mb-3 flex items-center justify-between">
                  <p className="text-xs font-bold text-[#4A594A]">
                    Digital Documents
                  </p>

                  <span className="text-[10px] font-medium text-[#8A9489]">
                    2 files
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3">

                  <div className="flex items-center gap-2.5 rounded-xl border border-[#E0E4DA] bg-white p-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#EDF1E9]">
                      <FileText className="h-4 w-4 text-[#6D8067]" />
                    </div>

                    <div>
                      <p className="text-[10px] font-bold text-[#4B594B]">
                        Warranty Card
                      </p>
                      <p className="text-[9px] text-[#929A91]">
                        PDF Document
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 rounded-xl border border-[#E0E4DA] bg-white p-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#EDF1E9]">
                      <FileText className="h-4 w-4 text-[#6D8067]" />
                    </div>

                    <div>
                      <p className="text-[10px] font-bold text-[#4B594B]">
                        Purchase Invoice
                      </p>
                      <p className="text-[9px] text-[#929A91]">
                        PDF Document
                      </p>
                    </div>
                  </div>

                </div>
              </div>

              {/* Scanner button */}
              <button
                onClick={onOpenScanModal}
                className="group mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-[#344936] py-3.5 text-xs font-bold text-white transition-all duration-300 hover:bg-[#27392B]"
              >
                <ScanLine className="h-4 w-4 transition-transform group-hover:scale-110" />
                Scan & Add Warranty
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </button>

            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
}