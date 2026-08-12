'use client';

import { useState } from 'react';
import { X, UploadCloud, ScanLine, Sparkles, CheckCircle2, AlertCircle, Calendar, DollarSign, Tag, Store, FileText } from 'lucide-react';
import confetti from 'canvas-confetti';
import { VisionScanResult, ProductCategory, Warranty } from '@/lib/types';
import { addWarrantyToStore } from '@/lib/mock-store';
import { createClient } from '@/lib/supabase/client';

interface AIScannerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (newWarranty: Warranty) => void;
}

export default function AIScannerModal({
  isOpen,
  onClose,
  onSuccess,
}: AIScannerModalProps) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState<VisionScanResult | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  // Form fields prefilled by AI scan
  const [title, setTitle] = useState('');
  const [brand, setBrand] = useState('');
  const [category, setCategory] = useState<ProductCategory>('Electronics');
  const [retailer, setRetailer] = useState('');
  const [purchaseDate, setPurchaseDate] = useState('');
  const [warrantyMonths, setWarrantyMonths] = useState(12);
  const [expiryDate, setExpiryDate] = useState('');
  const [serialNumber, setSerialNumber] = useState('');
  const [price, setPrice] = useState(0);
  const [notes, setNotes] = useState('');

  if (!isOpen) return null;

  const handleFileSelect = (file: File) => {
    setSelectedFile(file);
    const reader = new FileReader();
    reader.onload = () => {
      const base64 = reader.result as string;
      setPreviewUrl(base64);
      processImageWithAI(base64);
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileSelect(e.dataTransfer.files[0]);
    }
  };

  const processImageWithAI = async (base64Image: string) => {
    setIsScanning(true);
    setErrorMsg(null);

    try {
      // Fetch user custom groq key if stored in localStorage
      const customGroqKey = typeof window !== 'undefined' ? localStorage.getItem('wv_groq_api_key') : undefined;

      const res = await fetch('/api/scan-receipt', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          imageBase64: base64Image,
          groqApiKey: customGroqKey,
        }),
      });

      const json = await res.json();

      if (!res.ok || !json.success) {
        throw new Error(json.error || 'Failed to scan receipt with Groq AI');
      }

      const data: VisionScanResult = json.data;
      setScanResult(data);

      // Populate form fields
      setTitle(data.title || '');
      setBrand(data.brand || '');
      setCategory(data.category || 'Electronics');
      setRetailer(data.retailer || '');
      setPurchaseDate(data.purchase_date || new Date().toISOString().split('T')[0]);
      setWarrantyMonths(data.warranty_months || 12);
      setExpiryDate(data.expiry_date || '');
      setSerialNumber(data.serial_number || '');
      setPrice(data.price || 0);
      setNotes(data.notes || '');
    } catch (err: any) {
      console.error('Scan Error:', err);
      setErrorMsg(err.message || 'AI Vision scan failed. You can fill details manually.');
    } finally {
      setIsScanning(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !purchaseDate) {
      setErrorMsg('Product name and purchase date are required.');
      return;
    }

    setIsSaving(true);
    setErrorMsg(null);

    try {
      const supabase = createClient();
      const { data: userData } = await supabase.auth.getUser();

      let receiptUrlToSave = previewUrl || undefined;

      // If live Supabase authenticated, try upload file to bucket
      if (userData?.user && selectedFile) {
        try {
          const fileExt = selectedFile.name.split('.').pop();
          const fileName = `${userData.user.id}/${Date.now()}.${fileExt}`;
          const { error: uploadErr } = await supabase.storage
            .from('receipts')
            .upload(fileName, selectedFile, { upsert: true });

          if (!uploadErr) {
            const { data: pubUrlData } = supabase.storage
              .from('receipts')
              .getPublicUrl(fileName);
            receiptUrlToSave = pubUrlData.publicUrl;
          }
        } catch (storageErr) {
          console.warn('Storage upload warning:', storageErr);
        }
      }

      // Calculate expiry date if not entered
      let finalExpiry = expiryDate;
      if (!finalExpiry && purchaseDate) {
        const pDate = new Date(purchaseDate);
        pDate.setMonth(pDate.getMonth() + Number(warrantyMonths));
        finalExpiry = pDate.toISOString().split('T')[0];
      }

      const warrantyPayload = {
        title,
        brand,
        category,
        retailer,
        purchase_date: purchaseDate,
        warranty_months: Number(warrantyMonths),
        expiry_date: finalExpiry || purchaseDate,
        serial_number: serialNumber,
        price: Number(price),
        notes,
        receipt_url: receiptUrlToSave,
      };

      let createdWarranty: Warranty;

      if (userData?.user) {
        // Save to Supabase DB
        const { data: dbData, error: dbErr } = await supabase
          .from('warranties')
          .insert({
            user_id: userData.user.id,
            ...warrantyPayload,
          })
          .select()
          .single();

        if (dbErr) throw dbErr;
        createdWarranty = dbData as Warranty;
      } else {
        // Fallback to local store
        createdWarranty = addWarrantyToStore({
          user_id: 'demo-user-123',
          ...warrantyPayload,
        });
      }

      // Trigger celebrate confetti
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
        });
      } catch {}

      onSuccess(createdWarranty);
      onClose();
    } catch (err: any) {
      console.error('Save Warranty Error:', err);
      setErrorMsg(err.message || 'Failed to save warranty.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-3xl glass-panel rounded-3xl border border-slate-700 shadow-2xl p-6 sm:p-8 my-8 max-h-[90vh] overflow-y-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-blue-600 p-0.5 shadow-lg shadow-cyan-500/20">
              <div className="w-full h-full bg-[#090d16] rounded-[10px] flex items-center justify-center">
                <ScanLine className="w-5 h-5 text-cyan-400" />
              </div>
            </div>
            <div>
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                Groq Vision AI Receipt Scanner
                <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                  Llama 3.2
                </span>
              </h2>
              <p className="text-xs text-slate-400">Scan any receipt or enter item details manually</p>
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

        {/* Step 1: Upload Dropzone if no preview URL */}
        {!previewUrl ? (
          <div
            onDragOver={(e) => e.preventDefault()}
            onDrop={handleDrop}
            className="border-2 border-dashed border-slate-700 hover:border-cyan-500/60 rounded-2xl p-10 text-center bg-slate-900/60 hover:bg-slate-900/80 transition-all cursor-pointer group"
          >
            <input
              type="file"
              accept="image/*"
              className="hidden"
              id="receipt-file-input"
              onChange={(e) => e.target.files?.[0] && handleFileSelect(e.target.files[0])}
            />
            <label htmlFor="receipt-file-input" className="cursor-pointer space-y-4 block">
              <div className="w-16 h-16 rounded-2xl bg-slate-800 group-hover:bg-cyan-950/50 text-slate-400 group-hover:text-cyan-400 border border-slate-700 group-hover:border-cyan-500/30 mx-auto flex items-center justify-center transition-all">
                <UploadCloud className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-base font-bold text-white group-hover:text-cyan-400 transition-colors">
                  Drag & Drop Receipt Image Here
                </h3>
                <p className="text-xs text-slate-400 mt-1">Supports PNG, JPG, JPEG, WEBP (Max 10MB)</p>
              </div>
              <button
                type="button"
                className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 inline-flex items-center gap-2"
              >
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                Browse Files
              </button>
            </label>
          </div>
        ) : (
          <div className="space-y-6">
            
            {/* Image Preview & AI Spinner */}
            <div className="relative rounded-2xl overflow-hidden border border-slate-800 bg-slate-950 max-h-48 flex items-center justify-center">
              <img
                src={previewUrl}
                alt="Receipt Preview"
                className="max-h-48 object-contain w-full opacity-70"
              />
              {isScanning && (
                <div className="absolute inset-0 bg-[#090d16]/80 backdrop-blur-sm flex flex-col items-center justify-center space-y-3">
                  <div className="w-10 h-10 rounded-full border-2 border-cyan-400 border-t-transparent animate-spin" />
                  <span className="text-xs font-semibold text-cyan-400 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 animate-bounce" />
                    Groq Vision AI Extracting Details...
                  </span>
                </div>
              )}
              <button
                type="button"
                onClick={() => {
                  setPreviewUrl(null);
                  setSelectedFile(null);
                  setScanResult(null);
                }}
                className="absolute top-3 right-3 px-3 py-1.5 rounded-lg bg-black/70 hover:bg-black text-xs font-semibold text-slate-200 border border-slate-700"
              >
                Change Image
              </button>
            </div>

            {/* Step 2: Prefilled Edit Form */}
            <form onSubmit={handleSave} className="space-y-4">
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
                    placeholder="e.g. MacBook Pro 16"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm focus:outline-none focus:border-cyan-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 mb-1">
                    Brand / Manufacturer
                  </label>
                  <input
                    type="text"
                    value={brand}
                    onChange={(e) => setBrand(e.target.value)}
                    placeholder="e.g. Apple, Sony, Dyson"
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
                    Retailer / Seller
                  </label>
                  <input
                    type="text"
                    value={retailer}
                    onChange={(e) => setRetailer(e.target.value)}
                    placeholder="e.g. Best Buy, Amazon, Target"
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
                    Warranty Duration (Months)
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
                    Serial / Model Number
                  </label>
                  <input
                    type="text"
                    value={serialNumber}
                    onChange={(e) => setSerialNumber(e.target.value)}
                    placeholder="e.g. SN-998412-A"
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

                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-400 mb-1">
                    Coverage Notes / Terms
                  </label>
                  <textarea
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="e.g. Extended coverage covers drop protection and battery replacement."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white text-sm focus:outline-none focus:border-cyan-500"
                  />
                </div>
              </div>

              {/* Submit Buttons */}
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
                  disabled={isSaving || isScanning}
                  className="px-6 py-2.5 rounded-xl font-bold bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white text-xs shadow-lg shadow-cyan-500/20 transition-all flex items-center gap-2"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{isSaving ? 'Saving to Vault...' : 'Save Warranty'}</span>
                </button>
              </div>
            </form>
          </div>
        )}

      </div>
    </div>
  );
}
