'use client';

import { X, ExternalLink, Download } from 'lucide-react';

interface ReceiptViewerModalProps {
  isOpen: boolean;
  receiptUrl: string | null;
  title: string;
  onClose: () => void;
}

export default function ReceiptViewerModal({
  isOpen,
  receiptUrl,
  title,
  onClose,
}: ReceiptViewerModalProps) {
  if (!isOpen || !receiptUrl) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
      <div className="relative w-full max-w-3xl glass-panel rounded-3xl border border-slate-700 shadow-2xl p-6 overflow-hidden">
        
        <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-4">
          <div>
            <h3 className="text-base font-bold text-white">Receipt Document Viewer</h3>
            <p className="text-xs text-slate-400">{title}</p>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={receiptUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition-all flex items-center gap-1 text-xs"
              title="Open full image"
            >
              <ExternalLink className="w-4 h-4" />
            </a>
            <button
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-all"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="relative rounded-2xl overflow-hidden border border-slate-800 max-h-[70vh] flex items-center justify-center bg-slate-950 p-2">
          <img
            src={receiptUrl}
            alt={`Receipt for ${title}`}
            className="max-h-[65vh] object-contain w-full rounded-xl"
          />
        </div>

      </div>
    </div>
  );
}
