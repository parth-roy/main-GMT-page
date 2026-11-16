import React from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertTriangle, X, ShieldCheck, ArrowRight, UserCheck, Calendar, MapPin, Truck } from 'lucide-react';

export default function AlreadyRegisteredModal({
  isOpen,
  onClose,
  phone,
  record,
  type = 'driver',
}) {
  const navigate = useNavigate();

  if (!isOpen || !record) return null;

  const rawPhone = phone || record?.phone || '';
  const cleanPhone = rawPhone.replace(/\D/g, '').slice(-10);
  const fullName = record?.name || `${record?.firstName || ''} ${record?.lastName || ''}`.trim() || 'Driver Partner';
  const vehicleName = record?.vehicleType || record?.vehicleNumber || 'Commercial Freight Carrier';
  const locationName = record?.city || record?.state || 'Operational Hub';

  let formattedDate = 'Previously Registered';
  if (record?.createdAt) {
    try {
      const d = new Date(record.createdAt);
      formattedDate = d.toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      });
    } catch {
      formattedDate = 'Active in Database';
    }
  }

  const handleGoDashboard = () => {
    onClose();
    navigate('/driver');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-amber-200 dark:border-amber-900/50 p-6 sm:p-7 overflow-hidden animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Accent Strip */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-amber-400 via-orange-500 to-amber-500" />

        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors cursor-pointer"
          aria-label="Close Modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Icon & Title */}
        <div className="flex items-start gap-4 mb-5">
          <div className="w-13 h-13 rounded-2xl bg-amber-100 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0 border border-amber-200 dark:border-amber-800/60 shadow-inner">
            <AlertTriangle className="w-7 h-7" />
          </div>
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-black uppercase tracking-wider bg-amber-100 dark:bg-amber-950/80 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800 mb-1">
              <ShieldCheck className="w-3.5 h-3.5 text-amber-600" />
              <span>Record Already Exists</span>
            </div>
            <h3 className="text-lg font-black text-slate-900 dark:text-white leading-tight">
              Aapka Record Pehle Se Registered Hai!
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Mobile number <strong className="text-slate-900 dark:text-slate-200 font-mono">+91 {cleanPhone}</strong> GoMyTruck database me already darz hai.
            </p>
          </div>
        </div>

        {/* Existing Application Details Card */}
        <div className="bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 rounded-2xl p-4 mb-4 space-y-2.5 text-xs">
          <div className="flex items-center justify-between pb-2 border-b border-slate-200 dark:border-slate-700">
            <span className="text-slate-500 dark:text-slate-400 font-medium flex items-center gap-1.5">
              <UserCheck className="w-3.5 h-3.5 text-slate-400" /> Driver Name:
            </span>
            <span className="font-bold text-slate-800 dark:text-slate-100 capitalize">
              {fullName}
            </span>
          </div>

          <div className="flex items-center justify-between pb-2 border-b border-slate-200 dark:border-slate-700">
            <span className="text-slate-500 dark:text-slate-400 font-medium flex items-center gap-1.5">
              <Truck className="w-3.5 h-3.5 text-slate-400" /> Vehicle:
            </span>
            <span className="font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-wide">
              {String(vehicleName).replace(/[-_]/g, ' ')}
            </span>
          </div>

          <div className="flex items-center justify-between pb-2 border-b border-slate-200 dark:border-slate-700">
            <span className="text-slate-500 dark:text-slate-400 font-medium flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-slate-400" /> City / State:
            </span>
            <span className="font-bold text-slate-800 dark:text-slate-100">
              {locationName}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-slate-500 dark:text-slate-400 font-medium flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-slate-400" /> First Registered On:
            </span>
            <span className="font-mono font-semibold text-slate-600 dark:text-slate-300">
              {formattedDate}
            </span>
          </div>
        </div>

        {/* Reassurance Message */}
        <div className="bg-amber-50 dark:bg-amber-950/40 border border-amber-200/80 dark:border-amber-800/40 rounded-xl p-3 text-[11px] text-amber-900 dark:text-amber-200 leading-relaxed mb-5">
          <p className="font-semibold mb-0.5">💡 Aapko dobara form bharne ki jarurat nahi hai:</p>
          <p className="opacity-90">
            Aapka driver registration profile already GoMyTruck me active hai. Aapke latest documents aur updates profile me sync kar diye gaye hain.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="space-y-2">
          <button
            type="button"
            onClick={handleGoDashboard}
            className="w-full py-3.5 px-4 rounded-xl font-black text-xs text-white bg-emerald-600 hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-600 shadow-lg shadow-emerald-600/20 flex items-center justify-center gap-2 transition-all active:scale-98 cursor-pointer"
          >
            <span>Go to Driver Portal</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={onClose}
            className="w-full py-2.5 px-4 rounded-xl font-bold text-xs text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 transition-colors cursor-pointer text-center"
          >
            Got It, Close
          </button>
        </div>
      </div>
    </div>
  );
}
