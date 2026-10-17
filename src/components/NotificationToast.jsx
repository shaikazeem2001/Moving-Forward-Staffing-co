import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, CheckCircle2, ShieldAlert, Calendar, CreditCard, X, ExternalLink } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function NotificationToast() {
  const [toasts, setToasts] = useState([]);
  const { setIsNotificationCenterOpen } = useAuth();

  useEffect(() => {
    const handleNotification = (e) => {
      const notification = e.detail;
      if (!notification) return;

      const toastId = notification.id || `toast_${Date.now()}`;
      setToasts((prev) => [...prev, { ...notification, toastId }]);

      // Auto dismiss after 7.5 seconds
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.toastId !== toastId));
      }, 7500);
    };

    window.addEventListener('mfsc_notification_dispatched', handleNotification);
    return () => window.removeEventListener('mfsc_notification_dispatched', handleNotification);
  }, []);

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.toastId !== id));
  };

  const getIcon = (type) => {
    switch (type) {
      case 'LOGIN_ALERT':
        return <ShieldAlert className="w-5 h-5 text-amber-400" />;
      case 'CALENDAR_INVITE':
        return <Calendar className="w-5 h-5 text-blue-400" />;
      case 'PAYMENT_RECEIPT':
        return <CreditCard className="w-5 h-5 text-emerald-400" />;
      default:
        return <Mail className="w-5 h-5 text-[#ffffff]" />;
    }
  };

  const getBadgeColor = (type) => {
    switch (type) {
      case 'LOGIN_ALERT':
        return 'bg-amber-500/15 border-amber-500/30 text-amber-400';
      case 'CALENDAR_INVITE':
        return 'bg-blue-500/15 border-blue-500/30 text-blue-400';
      case 'PAYMENT_RECEIPT':
        return 'bg-emerald-500/15 border-emerald-500/30 text-emerald-400';
      default:
        return 'bg-[#ffffff]/15 border-[#ffffff]/30 text-[#ffffff]';
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-[9999] flex flex-col gap-3 pointer-events-none max-w-sm w-full px-3 sm:px-0">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.toastId}
            initial={{ opacity: 0, y: 30, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 400, damping: 25 }}
            className="pointer-events-auto w-full bg-black/95 backdrop-blur-xl border border-white/20 rounded-2xl p-4 shadow-[0_15px_45px_rgba(0,0,0,0.8)] text-white relative overflow-hidden"
          >
            {/* Ambient accent stripe */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#ffffff] via-emerald-400 to-white" />

            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-xl bg-white/10 shrink-0 border border-white/10 mt-0.5">
                  {getIcon(toast.type)}
                </div>

                <div className="space-y-1 pr-2">
                  <div className="flex items-center gap-2">
                    <span className={`text-[10px] uppercase font-mono font-bold px-2 py-0.5 rounded-full border ${getBadgeColor(toast.type)}`}>
                      Email Dispatched
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono">Just now</span>
                  </div>

                  <h5 className="font-bold text-xs sm:text-sm text-slate-100 line-clamp-1">
                    {toast.title || 'Notification Delivered'}
                  </h5>

                  <div className="text-[11px] text-slate-400 space-y-0.5 leading-snug">
                    <div>Client: <span className="text-slate-200 font-mono font-medium">{toast.recipient}</span></div>
                    <div className="text-[#ffffff] font-mono text-[10px]">Admin CC: <span className="font-semibold">{toast.adminRecipient || 'shaikazeemcse@gmail.com'}</span></div>
                  </div>
                </div>
              </div>

              <button
                onClick={() => removeToast(toast.toastId)}
                className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-white/10 transition-colors cursor-pointer shrink-0"
                aria-label="Dismiss notification"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Bottom Actions */}
            <div className="mt-3 pt-2.5 border-t border-white/10 flex items-center justify-between">
              <span className="text-[10px] text-slate-400 flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                Verified Delivery
              </span>

              <button
                onClick={() => {
                  removeToast(toast.toastId);
                  setIsNotificationCenterOpen(true);
                }}
                className="text-xs font-bold text-[#ffffff] hover:text-[#e2e8f0] flex items-center gap-1 transition-colors cursor-pointer"
              >
                <span>View Email Inbox</span>
                <ExternalLink className="w-3 h-3" />
              </button>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
