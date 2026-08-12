'use client';

import { useState } from 'react';
import { Clock, ShieldCheck, AlertTriangle, FileText, Copy, Check, Mail, Edit3, Trash2, ExternalLink } from 'lucide-react';
import { Warranty } from '@/lib/types';

interface WarrantyCardProps {
  warranty: Warranty;
  onEdit: (warranty: Warranty) => void;
  onDelete: (id: string) => void;
  onViewReceipt: (url: string, title: string) => void;
  onSendEmailReminder: (warranty: Warranty) => void;
}

export default function WarrantyCard({
  warranty,
  onEdit,
  onDelete,
  onViewReceipt,
  onSendEmailReminder,
}: WarrantyCardProps) {
  const [copiedSerial, setCopiedSerial] = useState(false);
  const [isSendingEmail, setIsSendingEmail] = useState(false);

  const expDate = new Date(warranty.expiry_date);
  const now = new Date();
  const diffDays = Math.ceil((expDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));

  const copySerial = () => {
    if (warranty.serial_number) {
      navigator.clipboard.writeText(warranty.serial_number);
      setCopiedSerial(true);
      setTimeout(() => setCopiedSerial(false), 2000);
    }
  };

  const handleEmailTrigger = async () => {
    setIsSendingEmail(true);
    await onSendEmailReminder(warranty);
    setIsSendingEmail(false);
  };

  return (
    <div className="glass-panel-interactive rounded-2xl p-5 border border-slate-800/80 flex flex-col justify-between space-y-4 group">
      
      {/* Top Tag & Status */}
      <div className="flex items-start justify-between gap-2">
        <div className="space-y-1">
          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-slate-800 text-cyan-400 border border-slate-700">
            {warranty.category || 'Electronics'}
          </span>
          <h3 className="text-base font-bold text-white group-hover:text-cyan-400 transition-colors line-clamp-1">
            {warranty.title}
          </h3>
          <p className="text-xs text-slate-400">
            {warranty.brand ? `${warranty.brand} \u2022 ` : ''}{warranty.retailer || 'Retail Store'}
          </p>
        </div>

        {/* Status Badge */}
        {warranty.status === 'active' && (
          <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center gap-1.5 shrink-0">
            <ShieldCheck className="w-3.5 h-3.5" />
            Active
          </span>
        )}
        {warranty.status === 'expiring_soon' && (
          <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20 flex items-center gap-1.5 shrink-0 animate-pulse">
            <Clock className="w-3.5 h-3.5" />
            Expiring Soon
          </span>
        )}
        {warranty.status === 'expired' && (
          <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-red-500/10 text-red-400 border border-red-500/20 flex items-center gap-1.5 shrink-0">
            <AlertTriangle className="w-3.5 h-3.5" />
            Expired
          </span>
        )}
      </div>

      {/* Middle Specs Grid */}
      <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800/80 space-y-2 text-xs">
        <div className="flex items-center justify-between">
          <span className="text-slate-500">Purchase Date:</span>
          <span className="text-slate-300 font-medium">{warranty.purchase_date}</span>
        </div>
        
        <div className="flex items-center justify-between">
          <span className="text-slate-500">Expiration Date:</span>
          <span
            className={`font-semibold ${
              warranty.status === 'expired'
                ? 'text-red-400'
                : warranty.status === 'expiring_soon'
                ? 'text-amber-400'
                : 'text-emerald-400'
            }`}
          >
            {warranty.expiry_date} ({diffDays > 0 ? `${diffDays} days left` : 'Expired'})
          </span>
        </div>

        {warranty.serial_number && (
          <div className="flex items-center justify-between pt-1 border-t border-slate-800">
            <span className="text-slate-500">Serial No:</span>
            <button
              onClick={copySerial}
              className="text-cyan-400 hover:text-cyan-300 font-mono font-semibold flex items-center gap-1 text-[11px]"
              title="Copy Serial Number"
            >
              <span>{warranty.serial_number}</span>
              {copiedSerial ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
            </button>
          </div>
        )}

        <div className="flex items-center justify-between pt-1 border-t border-slate-800">
          <span className="text-slate-500">Purchase Value:</span>
          <span className="font-extrabold text-white">
            ${Number(warranty.price || 0).toFixed(2)}
          </span>
        </div>
      </div>

      {warranty.notes && (
        <p className="text-xs text-slate-400 italic line-clamp-2 px-1">
          "{warranty.notes}"
        </p>
      )}

      {/* Card Action Buttons Footer */}
      <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          {warranty.receipt_url && (
            <button
              onClick={() => onViewReceipt(warranty.receipt_url!, warranty.title)}
              className="px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 border border-slate-700 flex items-center gap-1.5 transition-all"
              title="View Receipt Image"
            >
              <FileText className="w-3.5 h-3.5 text-cyan-400" />
              <span>Receipt</span>
            </button>
          )}

          <button
            onClick={handleEmailTrigger}
            disabled={isSendingEmail}
            className="px-2.5 py-1.5 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 text-xs text-cyan-400 border border-cyan-500/20 flex items-center gap-1.5 transition-all"
            title="Send Test Resend Email Notification"
          >
            <Mail className="w-3.5 h-3.5" />
            <span>{isSendingEmail ? 'Sending...' : 'Alert Email'}</span>
          </button>
        </div>

        <div className="flex items-center gap-1">
          <button
            onClick={() => onEdit(warranty)}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-all"
            title="Edit Record"
          >
            <Edit3 className="w-4 h-4" />
          </button>
          <button
            onClick={() => onDelete(warranty.id)}
            className="p-2 rounded-lg text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-all"
            title="Delete Record"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

    </div>
  );
}
