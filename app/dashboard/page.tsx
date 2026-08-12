'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ScanLine, Plus, AlertTriangle, Sparkles, Mail, FileText, ArrowRight, ShieldCheck, RefreshCw } from 'lucide-react';
import DashboardMetrics from '@/components/DashboardMetrics';
import AnalyticsCharts from '@/components/AnalyticsCharts';
import AIScannerModal from '@/components/AIScannerModal';
import WarrantyModal from '@/components/WarrantyModal';
import ReceiptViewerModal from '@/components/ReceiptViewerModal';
import { Warranty, DashboardStats, CategoryBreakdown, ExpiryTimelineData } from '@/lib/types';
import {
  getStoredWarranties,
  calculateDashboardStats,
  calculateCategoryBreakdown,
  calculateExpiryTimeline,
  deleteWarrantyFromStore,
} from '@/lib/mock-store';
import { createClient } from '@/lib/supabase/client';

export default function DashboardPage() {
  const router = useRouter();
  const [warranties, setWarranties] = useState<Warranty[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isScanModalOpen, setIsScanModalOpen] = useState(false);
  const [isManualModalOpen, setIsManualModalOpen] = useState(false);
  const [receiptModal, setReceiptModal] = useState<{ isOpen: boolean; url: string | null; title: string }>({
    isOpen: false,
    url: null,
    title: '',
  });

  const [notificationBanner, setNotificationBanner] = useState<string | null>(null);

  const fetchWarrantiesData = async () => {
    setIsLoading(true);
    try {
      const supabase = createClient();
      const { data: userData } = await supabase.auth.getUser();

      if (userData?.user) {
        // Fetch from live Supabase DB
        const { data, error } = await supabase
          .from('warranties')
          .select('*')
          .order('expiry_date', { ascending: true });

        if (!error && data) {
          setWarranties(data as Warranty[]);
          setIsLoading(false);
          return;
        }
      }

      // Fallback to local store
      const localData = getStoredWarranties();
      setWarranties(localData);
    } catch (e) {
      console.warn('Dashboard fetch warning, loading local store:', e);
      setWarranties(getStoredWarranties());
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchWarrantiesData();
  }, []);

  const stats: DashboardStats = calculateDashboardStats(warranties);
  const categoryData: CategoryBreakdown[] = calculateCategoryBreakdown(warranties);
  const timelineData: ExpiryTimelineData[] = calculateExpiryTimeline(warranties);

  const expiringWarranties = warranties.filter((w) => w.status === 'expiring_soon');

  const handleTestResendEmail = async (warranty: Warranty) => {
    try {
      const customResendKey = typeof window !== 'undefined' ? localStorage.getItem('wv_resend_api_key') : undefined;

      const res = await fetch('/api/send-reminder', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userEmail: 'user@example.com',
          warranty,
          resendApiKey: customResendKey,
        }),
      });

      const json = await res.json();
      if (json.success) {
        setNotificationBanner(
          `Resend Email Alert Triggered! ${json.result.simulated ? '(Simulated Mode)' : 'Email sent via Resend API.'}`
        );
        setTimeout(() => setNotificationBanner(null), 5000);
      }
    } catch (e) {
      console.error('Email trigger error:', e);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 space-y-8">
      
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold mb-2">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Protected Dashboard</span>
          </div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">
            Warranty Analytics & Overview
          </h1>
          <p className="text-sm text-slate-400">
            Real-time breakdown of coverage, upcoming expiration dates, and financial protection.
          </p>
        </div>

        {/* Action Toolbar */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsManualModalOpen(true)}
            className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition-all flex items-center gap-2"
          >
            <Plus className="w-4 h-4 text-cyan-400" />
            <span>Add Manual Record</span>
          </button>

          <button
            onClick={() => setIsScanModalOpen(true)}
            className="px-5 py-2.5 rounded-xl font-bold bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white text-xs shadow-lg shadow-cyan-500/20 transition-all flex items-center gap-2 group"
          >
            <ScanLine className="w-4 h-4 text-cyan-200 group-hover:rotate-12 transition-transform" />
            <span>Scan Receipt with AI</span>
          </button>
        </div>
      </div>

      {/* Alert Banner if Email triggered or warranties expiring */}
      {notificationBanner && (
        <div className="p-4 rounded-xl bg-cyan-950/60 border border-cyan-500/40 text-cyan-200 text-xs flex items-center justify-between shadow-lg">
          <div className="flex items-center gap-2">
            <Mail className="w-4 h-4 text-cyan-400 animate-bounce" />
            <span>{notificationBanner}</span>
          </div>
          <button onClick={() => setNotificationBanner(null)} className="text-xs text-slate-400 hover:text-white">
            Dismiss
          </button>
        </div>
      )}

      {expiringWarranties.length > 0 && !notificationBanner && (
        <div className="p-4 rounded-xl bg-amber-950/40 border border-amber-500/30 text-amber-300 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-lg">
          <div className="flex items-center gap-2.5">
            <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0" />
            <div>
              <span className="font-bold text-amber-200">
                Action Required: {expiringWarranties.length} {expiringWarranties.length === 1 ? 'warranty is' : 'warranties are'} expiring within 30 days!
              </span>
              <p className="text-[11px] text-amber-300/80">
                Review your items below and dispatch email reminders or file claims before coverage lapses.
              </p>
            </div>
          </div>
          <button
            onClick={() => handleTestResendEmail(expiringWarranties[0])}
            className="px-3.5 py-1.5 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 text-amber-200 font-semibold border border-amber-500/40 text-xs shrink-0 flex items-center gap-1.5"
          >
            <Mail className="w-3.5 h-3.5" />
            <span>Trigger Resend Email Test</span>
          </button>
        </div>
      )}

      {/* Stat Cards Row */}
      <DashboardMetrics stats={stats} />

      {/* Recharts Visual Analytics Section */}
      <AnalyticsCharts timelineData={timelineData} categoryData={categoryData} stats={stats} />

      {/* Recent Warranties Quick Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-white">Recent Inventory Items</h2>
          <button
            onClick={() => router.push('/warranties')}
            className="text-cyan-400 hover:text-cyan-300 text-xs font-semibold flex items-center gap-1"
          >
            <span>View All ({warranties.length})</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {isLoading ? (
          <div className="p-12 text-center text-slate-400 flex flex-col items-center justify-center space-y-3">
            <RefreshCw className="w-8 h-8 animate-spin text-cyan-400" />
            <span className="text-xs">Loading warranty records...</span>
          </div>
        ) : warranties.length === 0 ? (
          <div className="glass-panel rounded-2xl p-12 text-center space-y-4 border border-slate-800">
            <div className="w-12 h-12 rounded-2xl bg-slate-800 text-slate-400 mx-auto flex items-center justify-center">
              <FileText className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-white">No Warranties Added Yet</h3>
            <p className="text-xs text-slate-400 max-w-sm mx-auto">
              Scan your first receipt with Groq AI Vision or manually enter product details to begin tracking.
            </p>
            <button
              onClick={() => setIsScanModalOpen(true)}
              className="px-5 py-2.5 rounded-xl font-bold bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white text-xs shadow-lg shadow-cyan-500/20 inline-flex items-center gap-2"
            >
              <ScanLine className="w-4 h-4" />
              <span>Scan First Receipt</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {warranties.slice(0, 6).map((item) => (
              <div
                key={item.id}
                className="glass-panel rounded-xl p-4 border border-slate-800/80 space-y-3 flex flex-col justify-between"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-[10px] font-bold text-cyan-400 uppercase tracking-wider">
                      {item.category}
                    </span>
                    <h4 className="text-sm font-bold text-white line-clamp-1">{item.title}</h4>
                    <span className="text-xs text-slate-400">{item.retailer || 'Retail Store'}</span>
                  </div>
                  <span className="text-xs font-mono font-bold text-cyan-400">${item.price}</span>
                </div>

                <div className="flex items-center justify-between text-xs pt-2 border-t border-slate-800 text-slate-400">
                  <span>Expires: {item.expiry_date}</span>
                  <span
                    className={`font-semibold uppercase text-[10px] px-2 py-0.5 rounded ${
                      item.status === 'active'
                        ? 'bg-emerald-500/10 text-emerald-400'
                        : item.status === 'expiring_soon'
                        ? 'bg-amber-500/10 text-amber-400'
                        : 'bg-red-500/10 text-red-400'
                    }`}
                  >
                    {item.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Modals */}
      <AIScannerModal
        isOpen={isScanModalOpen}
        onClose={() => setIsScanModalOpen(false)}
        onSuccess={() => fetchWarrantiesData()}
      />

      <WarrantyModal
        isOpen={isManualModalOpen}
        onClose={() => setIsManualModalOpen(false)}
        onSuccess={() => fetchWarrantiesData()}
      />

      <ReceiptViewerModal
        isOpen={receiptModal.isOpen}
        receiptUrl={receiptModal.url}
        title={receiptModal.title}
        onClose={() => setReceiptModal({ isOpen: false, url: null, title: '' })}
      />

    </div>
  );
}
