import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, 
  Mail, 
  Calendar, 
  CreditCard, 
  ShieldCheck, 
  Download, 
  CheckCircle2, 
  Trash2, 
  ExternalLink,
  ChevronRight,
  Clock,
  Bell,
  Lock,
  Receipt
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { getNotificationHistory, markNotificationsAsRead } from '../services/emailNotificationService';

export default function NotificationCenterModal() {
  const { isNotificationCenterOpen, setIsNotificationCenterOpen } = useAuth();
  const [notifications, setNotifications] = useState([]);
  const [selectedNotification, setSelectedNotification] = useState(null);
  const [filter, setFilter] = useState('ALL'); // 'ALL' | 'LOGIN_ALERT' | 'CALENDAR_INVITE' | 'PAYMENT_RECEIPT'

  const cleanSubject = (str = '') => {
    // Strip leading emojis and whitespace for crisp executive look
    return str.replace(/[\u{1F300}-\u{1F9FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu, '').trim();
  };

  const refreshList = () => {
    const list = getNotificationHistory();
    setNotifications(list);
    if (list.length > 0 && !selectedNotification) {
      setSelectedNotification(list[0]);
    }
  };

  useEffect(() => {
    if (isNotificationCenterOpen) {
      refreshList();
      markNotificationsAsRead();
    }

    const handleUpdate = () => {
      refreshList();
    };

    window.addEventListener('mfsc_notification_dispatched', handleUpdate);
    window.addEventListener('mfsc_notifications_read', handleUpdate);
    return () => {
      window.removeEventListener('mfsc_notification_dispatched', handleUpdate);
      window.removeEventListener('mfsc_notifications_read', handleUpdate);
    };
  }, [isNotificationCenterOpen]);

  if (!isNotificationCenterOpen) return null;

  const handleClose = () => {
    setIsNotificationCenterOpen(false);
  };

  const handleClear = () => {
    localStorage.removeItem('mfsc_email_notifications');
    setNotifications([]);
    setSelectedNotification(null);
  };

  const handleDownloadICS = (notification) => {
    if (!notification?.icsContent) return;
    const blob = new Blob([notification.icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `MFSC-Consultation-${Date.now()}.ics`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const filtered = notifications.filter((n) => {
    if (filter === 'ALL') return true;
    return n.type === filter;
  });

  const getBadge = (type) => {
    switch (type) {
      case 'LOGIN_ALERT':
        return { label: 'Security Alert', icon: ShieldCheck };
      case 'CALENDAR_INVITE':
        return { label: 'Calendar Invite', icon: Calendar };
      case 'PAYMENT_RECEIPT':
        return { label: 'Payment Receipt', icon: Receipt };
      default:
        return { label: 'Notification', icon: Bell };
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto bg-black/85 backdrop-blur-md">
      
      {/* Backdrop */}
      <div className="fixed inset-0 -z-10" onClick={handleClose} />

      {/* Main Container - Crisp Monochrome Black & White Aesthetic */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 12 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        className="relative w-full max-w-5xl h-[90vh] sm:h-[85vh] bg-[#09090b] rounded-2xl sm:rounded-[34px] shadow-2xl overflow-hidden border border-white/15 flex flex-col text-white"
      >
        
        {/* Top Header */}
        <div className="px-4 sm:px-6 py-3.5 sm:py-4.5 bg-black border-b border-white/10 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl sm:rounded-2xl bg-white p-1.5 flex items-center justify-center shadow-md">
              <img 
                src="/team/Brand Identity/Logo Family/MFSC LOGO WITHOUT BACKGROUND 2.PNG" 
                alt="MFSC"
                className="h-full w-auto object-contain invert-0"
              />
            </div>
            <div>
              <div className="text-[10px] sm:text-[11px] font-mono font-bold text-zinc-400 uppercase tracking-widest flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                <span>Dispatched Communications Hub</span>
              </div>
              <h3 className="font-cinzel text-sm sm:text-lg font-bold text-white tracking-tight">
                Client Email &amp; Calendar Inbox
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {notifications.length > 0 && (
              <button
                onClick={handleClear}
                className="text-xs px-2.5 sm:px-3.5 py-1.5 rounded-full bg-white/5 hover:bg-white/15 text-zinc-300 hover:text-white border border-white/10 flex items-center gap-1.5 transition-colors cursor-pointer font-mono font-semibold"
                title="Clear all stored email notifications"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Clear History</span>
              </button>
            )}

            <button
              onClick={handleClose}
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-all cursor-pointer"
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Filter Navigation Tabs (Monochrome Style) */}
        <div className="px-4 sm:px-6 py-2.5 bg-black border-b border-white/10 flex items-center gap-2 overflow-x-auto scrollbar-none text-xs font-semibold shrink-0">
          {[
            { id: 'ALL', label: `All Inbound (${notifications.length})` },
            { id: 'LOGIN_ALERT', label: `Login Alerts (${notifications.filter(n => n.type === 'LOGIN_ALERT').length})` },
            { id: 'CALENDAR_INVITE', label: `Calendar Invites (${notifications.filter(n => n.type === 'CALENDAR_INVITE').length})` },
            { id: 'PAYMENT_RECEIPT', label: `Payment Receipts (${notifications.filter(n => n.type === 'PAYMENT_RECEIPT').length})` },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilter(tab.id)}
              className={`px-3 sm:px-4 py-1.5 rounded-full transition-all shrink-0 cursor-pointer whitespace-nowrap text-xs font-mono font-bold ${
                filter === tab.id
                  ? 'bg-white text-black shadow-md'
                  : 'bg-white/5 text-zinc-400 hover:bg-white/10 hover:text-white border border-white/5'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* 2-Pane Inbox View */}
        <div className="flex-1 flex flex-col md:flex-row overflow-hidden bg-[#09090b]">
          
          {/* Left: Message List */}
          <div className="w-full md:w-5/12 border-b md:border-b-0 md:border-r border-white/10 overflow-y-auto p-2.5 sm:p-3.5 space-y-2 max-h-[30vh] md:max-h-full">
            {filtered.length === 0 ? (
              <div className="text-center py-16 px-4 space-y-3">
                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mx-auto text-zinc-500 border border-white/10">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="text-white text-xs font-mono uppercase tracking-wider font-semibold">No notifications found</div>
                <p className="text-[11px] text-zinc-500 max-w-xs mx-auto">
                  Sign in, book a consultation, or purchase an advisory package to dispatch real-time alerts.
                </p>
              </div>
            ) : (
              filtered.map((item) => {
                const isSelected = selectedNotification?.id === item.id;
                const badge = getBadge(item.type);
                const BadgeIcon = badge.icon;
                const timeAgo = new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

                return (
                  <div
                    key={item.id}
                    onClick={() => setSelectedNotification(item)}
                    className={`p-4 rounded-2xl border transition-all cursor-pointer relative text-left ${
                      isSelected
                        ? 'bg-white/15 border-white shadow-xl ring-1 ring-white/20'
                        : 'bg-white/[0.03] border-white/5 hover:bg-white/[0.07] hover:border-white/15'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] font-mono uppercase font-bold px-2.5 py-0.5 rounded-full border border-white/20 bg-white/10 text-white flex items-center gap-1.5">
                        <BadgeIcon className="w-3 h-3 stroke-[2]" />
                        <span>{badge.label}</span>
                      </span>
                      <span className="text-[10px] text-zinc-400 font-mono flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {timeAgo}
                      </span>
                    </div>

                    <h5 className="font-bold text-xs sm:text-sm text-white line-clamp-1 mb-1 font-sans">
                      {cleanSubject(item.subject)}
                    </h5>

                    <p className="text-[11px] text-zinc-400 line-clamp-1 font-mono">
                      To: <span className="text-zinc-200">{item.recipient}</span>
                    </p>
                  </div>
                );
              })
            )}
          </div>

          {/* Right: Message Detail / Email Preview */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 bg-[#000000] flex flex-col">
            {selectedNotification ? (
              <div className="space-y-5 my-auto max-w-2xl mx-auto w-full text-left">
                
                {/* Meta Bar */}
                <div className="p-4.5 rounded-2xl bg-white/[0.04] border border-white/10 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h4 className="font-bold text-sm sm:text-base text-white font-cinzel">
                      {cleanSubject(selectedNotification.subject)}
                    </h4>

                    {selectedNotification.icsContent && (
                      <button
                        onClick={() => handleDownloadICS(selectedNotification)}
                        className="px-4 py-2 rounded-full bg-white hover:bg-zinc-200 text-black text-xs font-mono font-bold uppercase tracking-wider flex items-center gap-2 shadow-md transition-all cursor-pointer"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Download .ICS</span>
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs text-zinc-300 font-mono pt-2 border-t border-white/10">
                    <div>
                      <span className="text-zinc-500">Client: </span>
                      <span className="text-white font-semibold">{selectedNotification.recipient}</span>
                    </div>
                    <div>
                      <span className="text-zinc-500">Admin CC: </span>
                      <span className="text-zinc-300 font-semibold">{selectedNotification.adminRecipient || 'shaikazeemcse@gmail.com'}</span>
                    </div>
                    <div>
                      <span className="text-zinc-500">Date: </span>
                      <span>{new Date(selectedNotification.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                    </div>
                  </div>
                </div>

                {/* Formatted Rendered HTML Email Preview */}
                <div className="rounded-2xl overflow-hidden border border-zinc-800 bg-white shadow-2xl">
                  <div className="bg-zinc-900 px-4 py-2.5 border-b border-zinc-800 text-xs font-mono text-zinc-300 flex items-center justify-between">
                    <span className="uppercase tracking-wider text-[11px]">Delivered Client Email Verification</span>
                    <span className="text-white font-bold flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                      <span>Verified Dispatch</span>
                    </span>
                  </div>

                  <div 
                    className="p-4 sm:p-6 max-w-full overflow-x-auto text-slate-900"
                    dangerouslySetInnerHTML={{ 
                      __html: (selectedNotification.htmlContent || '')
                        .replaceAll('#e1a859', '#ffffff')
                        .replaceAll('#b87d28', '#0f172a')
                        .replaceAll('#dcfce7', '#000000')
                        .replaceAll('#15803d', '#ffffff')
                        .replaceAll('#fef3c7', '#000000')
                        .replaceAll('#92400e', '#ffffff')
                    }}
                  />
                </div>

              </div>
            ) : (
              <div className="text-center py-24 text-zinc-500 text-xs space-y-2 my-auto">
                <Mail className="w-8 h-8 mx-auto text-zinc-600 opacity-60" />
                <p className="font-mono">Select any notification on the left to preview its full delivered layout.</p>
              </div>
            )}
          </div>

        </div>

      </motion.div>
    </div>
  );
}
