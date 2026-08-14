'use client';

import { useState, useEffect } from 'react';
import { Search, Filter, Plus, ScanLine, Grid, List, ShieldCheck, Mail, RefreshCw, SlidersHorizontal } from 'lucide-react';
import WarrantyCard from '@/components/WarrantyCard';
import AIScannerModal from '@/components/AIScannerModal';
import WarrantyModal from '@/components/WarrantyModal';
import ReceiptViewerModal from '@/components/ReceiptViewerModal';
import { Warranty, ProductCategory } from '@/lib/types';
import {
  getStoredWarranties,
  deleteWarrantyFromStore,
} from '@/lib/mock-store';
import { createClient } from '@/lib/supabase/client';

export default function WarrantiesPage() {
  const [warranties, setWarranties] = useState<Warranty[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [selectedStatus, setSelectedStatus] = useState<string>('ALL');
  const [sortBy, setSortBy] = useState<'expiry' | 'date' | 'price'>('expiry');
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');

  // Modals state
  const [isScanModalOpen, setIsScanModalOpen] = useState(false);
  const [isWarrantyModalOpen, setIsWarrantyModalOpen] = useState(false);
  const [warrantyToEdit, setWarrantyToEdit] = useState<Warranty | null>(null);
  const [receiptModal, setReceiptModal] = useState<{ isOpen: boolean; url: string | null; title: string }>({
    isOpen: false,
    url: null,
    title: '',
  });

  const [notification, setNotification] = useState<string | null>(null);

  const fetchWarranties = async () => {
    setIsLoading(true);
    try {
      const supabase = createClient();
      const { data: userData } = await supabase.auth.getUser();

      if (userData?.user) {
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

      setWarranties(getStoredWarranties());
    } catch (e) {
      console.warn('Warranties fetch warning:', e);
      setWarranties(getStoredWarranties());
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchWarranties();
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this warranty record?')) return;

    try {
      const supabase = createClient();
      const { data: userData } = await supabase.auth.getUser();

      if (userData?.user) {
        await supabase.from('warranties').delete().eq('id', id);
      } else {
        deleteWarrantyFromStore(id);
      }

      setNotification('Warranty record deleted.');
      setTimeout(() => setNotification(null), 3000);
      fetchWarranties();
    } catch (e) {
      console.error('Delete error:', e);
    }
  };

  const handleEdit = (w: Warranty) => {
    setWarrantyToEdit(w);
    setIsWarrantyModalOpen(true);
  };

  const handleSendEmailReminder = async (warranty: Warranty) => {
  try {
    const supabase = createClient();

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user?.email) {
      setNotification('Unable to find your logged-in email.');
      setTimeout(() => setNotification(null), 4000);
      return;
    }

    const res = await fetch('/api/send-reminder', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        userEmail: user.email,
        warranty,
      }),
    });

    const json = await res.json();

    if (!res.ok || !json.success) {
      throw new Error(
        json.error || 'Failed to send warranty reminder.'
      );
    }

    setNotification(
      `Email sent successfully to ${user.email}.`
    );

    setTimeout(() => setNotification(null), 5000);
  } catch (error) {
    console.error('Email alert trigger error:', error);

    setNotification(
      error instanceof Error
        ? error.message
        : 'Failed to send email.'
    );

    setTimeout(() => setNotification(null), 5000);
  }
};

  // Filter & Sort Logic
  const filteredWarranties = warranties
    .filter((w) => {
      const matchesSearch =
        w.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (w.brand || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
        (w.retailer || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
        (w.serial_number || '').toLowerCase().includes(searchTerm.toLowerCase());

      const matchesCategory = selectedCategory === 'ALL' || w.category === selectedCategory;
      const matchesStatus = selectedStatus === 'ALL' || w.status === selectedStatus;

      return matchesSearch && matchesCategory && matchesStatus;
    })
    .sort((a, b) => {
      if (sortBy === 'expiry') {
        return new Date(a.expiry_date).getTime() - new Date(b.expiry_date).getTime();
      }
      if (sortBy === 'date') {
        return new Date(b.purchase_date).getTime() - new Date(a.purchase_date).getTime();
      }
      if (sortBy === 'price') {
        return Number(b.price || 0) - Number(a.price || 0);
      }
      return 0;
    });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 space-y-8">
      
      {/* Top Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-semibold mb-2">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Full CRUD Inventory</span>
          </div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">
            Warranty Records Vault
          </h1>
          <p className="text-sm text-slate-400">
            Organize, search, edit, and safeguard all your purchase receipts and active coverage policies.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              setWarrantyToEdit(null);
              setIsWarrantyModalOpen(true);
            }}
            className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition-all flex items-center gap-2"
          >
            <Plus className="w-4 h-4 text-cyan-400" />
            <span>Add Record</span>
          </button>

          <button
            onClick={() => setIsScanModalOpen(true)}
            className="px-5 py-2.5 rounded-xl font-bold bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white text-xs shadow-lg shadow-cyan-500/20 transition-all flex items-center gap-2 group"
          >
            <ScanLine className="w-4 h-4 text-cyan-200 group-hover:rotate-12 transition-transform" />
            <span>AI Receipt Scan</span>
          </button>
        </div>
      </div>

      {notification && (
        <div className="p-4 rounded-xl bg-cyan-950/60 border border-cyan-500/40 text-cyan-200 text-xs flex items-center gap-2">
          <Mail className="w-4 h-4 text-cyan-400" />
          <span>{notification}</span>
        </div>
      )}

      {/* Search & Filtering Control Bar */}
      <div className="glass-panel rounded-2xl p-4 border border-slate-800/80 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
          
          {/* Search Box (5 Cols) */}
          <div className="sm:col-span-5 relative">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search product, brand, retailer, or serial..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:border-cyan-500"
            />
            <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-3" />
          </div>

          {/* Category Filter (3 Cols) */}
          <div className="sm:col-span-3">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:border-cyan-500"
            >
              <option value="ALL">All Categories</option>
              <option value="Electronics">Electronics</option>
              <option value="Home Appliances">Home Appliances</option>
              <option value="Laptops & Computers">Laptops & Computers</option>
              <option value="Furniture">Furniture</option>
              <option value="Automotive">Automotive</option>
              <option value="Tools & Hardware">Tools & Hardware</option>
              <option value="Fashion & Wearables">Fashion & Wearables</option>
              <option value="Other">Other</option>
            </select>
          </div>

          {/* Sort By (2 Cols) */}
          <div className="sm:col-span-2">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="w-full px-3 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:border-cyan-500"
            >
              <option value="expiry">Sort: Expiry Date</option>
              <option value="date">Sort: Purchase Date</option>
              <option value="price">Sort: Price (High-Low)</option>
            </select>
          </div>

          {/* View Toggle (2 Cols) */}
          <div className="sm:col-span-2 flex items-center justify-end gap-1 bg-slate-900 p-1 rounded-xl border border-slate-800">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-lg text-xs transition-all ${
                viewMode === 'grid' ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30' : 'text-slate-400 hover:text-white'
              }`}
              title="Grid View"
            >
              <Grid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('table')}
              className={`p-2 rounded-lg text-xs transition-all ${
                viewMode === 'table' ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30' : 'text-slate-400 hover:text-white'
              }`}
              title="Table View"
            >
              <List className="w-4 h-4" />
            </button>
          </div>

        </div>

        {/* Status Pill Filters */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-800/60 text-xs">
          <span className="text-slate-500 font-semibold mr-1">Status:</span>
          {['ALL', 'active', 'expiring_soon', 'expired'].map((status) => (
            <button
              key={status}
              onClick={() => setSelectedStatus(status)}
              className={`px-3 py-1 rounded-full text-xs font-semibold transition-all capitalize ${
                selectedStatus === status
                  ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/40'
                  : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
              }`}
            >
              {status === 'ALL' ? 'All Statuses' : status.replace('_', ' ')}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content Grid / Table */}
      {isLoading ? (
        <div className="p-16 text-center text-slate-400 flex flex-col items-center justify-center space-y-3">
          <RefreshCw className="w-8 h-8 animate-spin text-cyan-400" />
          <span className="text-xs">Loading warranty inventory...</span>
        </div>
      ) : filteredWarranties.length === 0 ? (
        <div className="glass-panel rounded-2xl p-16 text-center space-y-4 border border-slate-800">
          <h3 className="text-lg font-bold text-white">No Matching Warranties Found</h3>
          <p className="text-xs text-slate-400 max-w-sm mx-auto">
            Try adjusting your search criteria or category filter, or add a new warranty record.
          </p>
          <button
            onClick={() => {
              setSearchTerm('');
              setSelectedCategory('ALL');
              setSelectedStatus('ALL');
            }}
            className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs font-semibold border border-slate-700 hover:bg-slate-700"
          >
            Reset Filters
          </button>
        </div>
      ) : viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredWarranties.map((w) => (
            <WarrantyCard
              key={w.id}
              warranty={w}
              onEdit={handleEdit}
              onDelete={handleDelete}
              onViewReceipt={(url, title) => setReceiptModal({ isOpen: true, url, title })}
              onSendEmailReminder={handleSendEmailReminder}
            />
          ))}
        </div>
      ) : (
        /* Table View */
        <div className="glass-panel rounded-2xl border border-slate-800 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="bg-slate-900/90 text-slate-400 uppercase text-[10px] font-bold border-b border-slate-800">
                <tr>
                  <th className="p-4">Product Name</th>
                  <th className="p-4">Category</th>
                  <th className="p-4">Retailer</th>
                  <th className="p-4">Purchase Date</th>
                  <th className="p-4">Expiry Date</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Price</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {filteredWarranties.map((w) => (
                  <tr key={w.id} className="hover:bg-slate-800/40 transition-colors">
                    <td className="p-4 font-semibold text-white">
                      {w.title}
                      {w.brand && <span className="block text-[11px] text-slate-400 font-normal">{w.brand}</span>}
                    </td>
                    <td className="p-4 text-slate-400">{w.category}</td>
                    <td className="p-4 text-slate-400">{w.retailer || 'N/A'}</td>
                    <td className="p-4 text-slate-400">{w.purchase_date}</td>
                    <td className="p-4 font-semibold text-emerald-400">{w.expiry_date}</td>
                    <td className="p-4">
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                          w.status === 'active'
                            ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                            : w.status === 'expiring_soon'
                            ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                            : 'bg-red-500/10 text-red-400 border border-red-500/20'
                        }`}
                      >
                        {w.status}
                      </span>
                    </td>
                    <td className="p-4 font-mono font-bold text-white">${w.price}</td>
                    <td className="p-4 text-right space-x-2">
                      <button
                        onClick={() => handleEdit(w)}
                        className="px-2.5 py-1 rounded bg-slate-800 text-slate-300 hover:text-white"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(w.id)}
                        className="px-2.5 py-1 rounded bg-red-500/10 text-red-400 hover:bg-red-500/20"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Modals */}
      <AIScannerModal
        isOpen={isScanModalOpen}
        onClose={() => setIsScanModalOpen(false)}
        onSuccess={() => fetchWarranties()}
      />

      <WarrantyModal
        isOpen={isWarrantyModalOpen}
        warrantyToEdit={warrantyToEdit}
        onClose={() => {
          setIsWarrantyModalOpen(false);
          setWarrantyToEdit(null);
        }}
        onSuccess={() => fetchWarranties()}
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
