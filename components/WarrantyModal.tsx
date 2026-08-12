'use client';

import { useState, useEffect } from 'react';
import { X, CheckCircle2, AlertCircle, FileText } from 'lucide-react';
import { Warranty, ProductCategory } from '@/lib/types';
import { addWarrantyToStore, updateWarrantyInStore } from '@/lib/mock-store';
import { createClient } from '@/lib/supabase/client';

interface WarrantyModalProps {
  isOpen: boolean;
  warrantyToEdit?: Warranty | null;
  onClose: () => void;
  onSuccess: () => void;
}

export default function WarrantyModal({
  isOpen,
  warrantyToEdit,
  onClose,
  onSuccess,
}: WarrantyModalProps) {
  const [title, setTitle] = useState('');
  const [brand, setBrand] = useState('');
  const [category, setCategory] = useState<ProductCategory>('Electronics');
  const [retailer, setRetailer] = useState('');
  const [purchaseDate, setPurchaseDate] = useState('');
  const [warrantyMonths, setWarrantyMonths] = useState(12);
  const [expiryDate, setExpiryDate] = useState('');
  const [serialNumber, setSerialNumber] = useState('');
  const [price, setPrice] = useState(0);
  const [receiptUrl, setReceiptUrl] = useState('');
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (warrantyToEdit) {
      setTitle(warrantyToEdit.title || '');
      setBrand(warrantyToEdit.brand || '');
      setCategory(warrantyToEdit.category || 'Electronics');
      setRetailer(warrantyToEdit.retailer || '');
      setPurchaseDate(warrantyToEdit.purchase_date || '');
      setWarrantyMonths(warrantyToEdit.warranty_months || 12);
      setExpiryDate(warrantyToEdit.expiry_date || '');
      setSerialNumber(warrantyToEdit.serial_number || '');
      setPrice(warrantyToEdit.price || 0);
      setReceiptUrl(warrantyToEdit.receipt_url || '');
      setNotes(warrantyToEdit.notes || '');
    } else {
      setTitle('');
      setBrand('');
      setCategory('Electronics');
      setRetailer('');
      setPurchaseDate(new Date().toISOString().split('T')[0]);
      setWarrantyMonths(12);
      const defaultExp = new Date();
      defaultExp.setFullYear(defaultExp.getFullYear() + 1);
      setExpiryDate(defaultExp.toISOString().split('T')[0]);
      setSerialNumber('');
      setPrice(0);
      setReceiptUrl('');
      setNotes('');
    }
  }, [warrantyToEdit, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !purchaseDate) {
      setErrorMsg('Product title and purchase date are required.');
      return;
    }

    setIsSubmitting(true);
    setErrorMsg(null);

    try {
      const supabase = createClient();
      const { data: userData } = await supabase.auth.getUser();

      let finalExp = expiryDate;
      if (!finalExp && purchaseDate) {
        const d = new Date(purchaseDate);
        d.setMonth(d.getMonth() + Number(warrantyMonths));
        finalExp = d.toISOString().split('T')[0];
      }

      const payload = {
        title,
        brand,
        category,
        retailer,
        purchase_date: purchaseDate,
        warranty_months: Number(warrantyMonths),
        expiry_date: finalExp || purchaseDate,
        serial_number: serialNumber,
        price: Number(price),
        receipt_url: receiptUrl,
        notes,
      };

      if (warrantyToEdit) {
        if (userData?.user) {
          const { error } = await supabase
            .from('warranties')
            .update(payload)
            .eq('id', warrantyToEdit.id);
          if (error) throw error;
        } else {
          updateWarrantyInStore(warrantyToEdit.id, payload);
        }
      } else {
        if (userData?.user) {
          const { error } = await supabase.from('warranties').insert({
            user_id: userData.user.id,
            ...payload,
          });
          if (error) throw error;
        } else {
          addWarrantyToStore({
            user_id: 'demo-user-123',
            ...payload,
          });
        }
      }

      onSuccess();
      onClose();
    } catch (err: any) {
      console.error('Submit Warranty Error:', err);
      setErrorMsg(err.message || 'Failed to save warranty record.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-2xl glass-panel rounded-3xl border border-slate-700 shadow-2xl p-6 sm:p-8 my-8 max-h-[90vh] overflow-y-auto">
        
        <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">
                {warrantyToEdit ? 'Edit Warranty Record' : 'Add Manual Warranty'}
              </h2>
              <p className="text-xs text-slate-400">Manage item dates, serials, and store details</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {errorMsg && (
          <div className="p-3 mb-6 rounded-xl bg-red-950/40 border border-red-500/30 text-red-300 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">
                Product Title *
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. LG OLED TV"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm focus:outline-none focus:border-cyan-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">
                Brand Name
              </label>
              <input
                type="text"
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                placeholder="e.g. LG"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm focus:outline-none focus:border-cyan-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as ProductCategory)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm focus:outline-none focus:border-cyan-500"
              >
                <option value="Electronics">Electronics</option>
                <option value="Home Appliances">Home Appliances</option>
                <option value="Laptops & Computers">Laptops & Computers</option>
                <option value="Furniture">Furniture</option>
                <option value="Automotive">Automotive</option>
                <option value="Tools & Hardware">Tools & Hardware</option>
                <option value="Fashion & Wearables">Fashion & Wearables</option>
                <option value="Fitness & Sports">Fitness & Sports</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">
                Retailer
              </label>
              <input
                type="text"
                value={retailer}
                onChange={(e) => setRetailer(e.target.value)}
                placeholder="e.g. Amazon"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm focus:outline-none focus:border-cyan-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">
                Purchase Date *
              </label>
              <input
                type="date"
                required
                value={purchaseDate}
                onChange={(e) => setPurchaseDate(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm focus:outline-none focus:border-cyan-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">
                Warranty Months
              </label>
              <input
                type="number"
                min="1"
                max="120"
                value={warrantyMonths}
                onChange={(e) => {
                  const m = Number(e.target.value);
                  setWarrantyMonths(m);
                  if (purchaseDate) {
                    const d = new Date(purchaseDate);
                    d.setMonth(d.getMonth() + m);
                    setExpiryDate(d.toISOString().split('T')[0]);
                  }
                }}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm focus:outline-none focus:border-cyan-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">
                Expiration Date
              </label>
              <input
                type="date"
                value={expiryDate}
                onChange={(e) => setExpiryDate(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm focus:outline-none focus:border-cyan-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">
                Serial Number
              </label>
              <input
                type="text"
                value={serialNumber}
                onChange={(e) => setSerialNumber(e.target.value)}
                placeholder="SN-12345"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm font-mono focus:outline-none focus:border-cyan-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">
                Price ($ USD)
              </label>
              <input
                type="number"
                step="0.01"
                value={price}
                onChange={(e) => setPrice(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm focus:outline-none focus:border-cyan-500"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1">
                Receipt Image URL (Optional)
              </label>
              <input
                type="url"
                value={receiptUrl}
                onChange={(e) => setReceiptUrl(e.target.value)}
                placeholder="https://..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm focus:outline-none focus:border-cyan-500"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-400 mb-1">
                Notes
              </label>
              <textarea
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Coverage terms..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm focus:outline-none focus:border-cyan-500"
              />
            </div>

          </div>

          <div className="pt-4 border-t border-slate-800 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl text-xs font-semibold text-slate-400 hover:text-white hover:bg-slate-800 transition-all"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-6 py-2.5 rounded-xl font-bold bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white text-xs shadow-lg shadow-cyan-500/20 transition-all flex items-center gap-2"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{isSubmitting ? 'Saving...' : 'Save Record'}</span>
            </button>
          </div>
        </form>

      </div>
    </div>
  );
}
