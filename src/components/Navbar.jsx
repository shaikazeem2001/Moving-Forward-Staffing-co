import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Bell, User, LogOut, ShieldCheck, Mail, CreditCard, ArrowRight, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { getNotificationHistory } from '../services/emailNotificationService';

export default function Navbar({ activeTab, setActiveTab, openConsultationModal }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);

  const { currentUser, isLoggedIn, openAuth, logout, setIsNotificationCenterOpen, setIsPaymentModalOpen } = useAuth();

  const updateUnreadCount = () => {
    try {
      const history = getNotificationHistory();
      const unread = history.filter((n) => !n.read).length;
      setUnreadCount(unread);
    } catch {
      setUnreadCount(0);
    }
  };

  useEffect(() => {
    updateUnreadCount();
    window.addEventListener('mfsc_notification_dispatched', updateUnreadCount);
    window.addEventListener('mfsc_notifications_read', updateUnreadCount);
    return () => {
      window.removeEventListener('mfsc_notification_dispatched', updateUnreadCount);
      window.removeEventListener('mfsc_notifications_read', updateUnreadCount);
    };
  }, []);

  const handleNavClick = (id) => {
    setActiveTab(id);
    setMobileMenuOpen(false);
    setUserDropdownOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'business-services', label: 'Business Solutions' },
    { id: 'individual-services', label: 'Individual Solutions' },
    { id: 'resources-events', label: 'Resources & Events' },
    { id: 'assessment', label: 'Assessment' },
    { id: 'contact', label: 'Contact Us' },
  ];

  const currentActiveItem = navItems.find((item) => item.id === activeTab) || navItems[0];

  return (
    <header className="fixed top-3 sm:top-5 left-0 right-0 z-50 flex flex-col items-center pointer-events-none px-2 sm:px-6">
      
      {/* ── MAIN FLOATING CAPSULE BAR (EXACT MATCH TO 2ND PICTURE) ── */}
      <div className="pointer-events-auto flex items-center justify-between gap-1 sm:gap-2.5 bg-black/95 backdrop-blur-xl border border-white/15 rounded-full p-1 sm:p-2 shadow-[0_16px_40px_rgba(0,0,0,0.6)] transition-all max-w-full">
        
        {/* 1. SEPARATE LOGO BOX */}
        <div
          onClick={() => handleNavClick('home')}
          className="h-10 w-10 sm:h-14 sm:w-14 rounded-full bg-white flex items-center justify-center p-1.5 sm:p-2 shadow-lg cursor-pointer hover:scale-105 transition-transform duration-200 shrink-0"
          title="Moving Forward Solutions Co. - Home"
        >
          <img 
            src="/team/Brand Identity/Logo Family/MFSC LOGO WITHOUT BACKGROUND 2.PNG" 
            alt="MFSC Logo" 
            className="h-6 sm:h-10 w-auto object-contain"
          />
        </div>

        {/* 2. CENTER NAVIGATION CONTENTS (WATER DROPLET FLUID TRANSITION) */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-1.5 relative px-1" aria-label="Main Navigation">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;

            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`relative px-3 xl:px-4 py-2 text-xs uppercase tracking-wider font-semibold rounded-full transition-colors duration-200 cursor-pointer shrink-0 z-10 ${
                  isActive
                    ? 'text-slate-950 font-bold'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {/* Flowing Water Droplet Background Pill */}
                {isActive && (
                  <motion.div
                    layoutId="navWaterDroplet"
                    transition={{
                      type: 'spring',
                      stiffness: 380,
                      damping: 26,
                      mass: 0.7,
                    }}
                    className="absolute inset-0 bg-white rounded-full shadow-md -z-10"
                  />
                )}
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Mobile current active label */}
        <div className="flex lg:hidden items-center px-1.5">
          <span className="font-cinzel text-xs font-bold text-white uppercase tracking-wider truncate max-w-[80px] xs:max-w-[100px] sm:max-w-[120px]">
            {currentActiveItem.label}
          </span>
        </div>

        {/* 3. RIGHT ACTIONS GROUP: NOTIFICATIONS, AUTH, & BOOK A CONSULT */}
        <div className="flex items-center gap-1 sm:gap-2">
          
          {/* Notification Bell with Badge */}
          <button
            onClick={() => setIsNotificationCenterOpen(true)}
            className="relative p-1.5 sm:p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-all cursor-pointer shrink-0"
            title="Communications Hub & Dispatched Emails"
            aria-label="Notification center"
          >
            <Bell className="w-4 h-4 text-slate-200" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4.5 h-4.5 rounded-full bg-white text-black font-mono font-bold text-[10px] flex items-center justify-center shadow-md">
                {unreadCount > 9 ? '9+' : unreadCount}
              </span>
            )}
          </button>

          {/* Authentication System Pill -> Navigates to Separate Login Page */}
          {!isLoggedIn ? (
            <button
              onClick={() => {
                setActiveTab('login');
                window.location.hash = 'login';
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="bg-white hover:bg-zinc-200 text-black font-cinzel font-bold text-[11px] sm:text-xs uppercase tracking-wider px-2.5 sm:px-4 py-1.5 sm:py-2.5 rounded-full shadow-md hover:scale-105 transition-all duration-200 shrink-0 cursor-pointer flex items-center gap-1.5 border border-white/20"
              title="Sign In with Firebase"
            >
              <User className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Sign In</span>
            </button>
          ) : (
            <div className="relative">
              <button
                onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                className="flex items-center gap-2 p-1 sm:pr-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 transition-all cursor-pointer text-left"
              >
                <img
                  src={currentUser.photoURL || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(currentUser.displayName || 'Client')}`}
                  alt="Avatar"
                  className="w-7 h-7 sm:w-8 sm:h-8 rounded-full object-cover border border-white/40"
                />
                <span className="hidden sm:inline text-xs font-semibold text-slate-100 max-w-[90px] truncate">
                  {currentUser.displayName || 'Partner'}
                </span>
              </button>

              {/* User Dropdown */}
              <AnimatePresence>
                {userDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute right-0 mt-2 w-64 bg-[#0a0a0a] border border-white/15 rounded-2xl p-3 shadow-2xl z-50 text-slate-200 space-y-2 text-xs"
                  >
                    <div className="p-2 rounded-xl bg-white/5 border border-white/5">
                      <div className="font-bold text-white truncate">{currentUser.displayName}</div>
                      <div className="text-[11px] text-slate-400 font-mono truncate">{currentUser.email}</div>
                      <div className="mt-1 flex items-center gap-1 text-[10px] text-emerald-400 font-mono">
                        <ShieldCheck className="w-3 h-3" />
                        <span>Verified Account</span>
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        setUserDropdownOpen(false);
                        setIsNotificationCenterOpen(true);
                      }}
                      className="w-full text-left px-3 py-2 rounded-xl hover:bg-white/10 flex items-center justify-between transition-colors cursor-pointer"
                    >
                      <span className="flex items-center gap-2">
                        <Mail className="w-3.5 h-3.5 text-white" />
                        <span>Email Notifications</span>
                      </span>
                      {unreadCount > 0 && (
                        <span className="px-1.5 py-0.5 rounded-full bg-white text-black font-bold text-[10px]">
                          {unreadCount}
                        </span>
                      )}
                    </button>

                    <button
                      onClick={() => {
                        setUserDropdownOpen(false);
                        setActiveTab('payment');
                        window.location.hash = 'payment';
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="w-full text-left px-3 py-2 rounded-xl hover:bg-white/10 flex items-center gap-2 transition-colors cursor-pointer"
                    >
                      <CreditCard className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Payment Portal</span>
                    </button>

                    <div className="border-t border-white/10 pt-1">
                      <button
                        onClick={() => {
                          setUserDropdownOpen(false);
                          logout();
                        }}
                        className="w-full text-left px-3 py-2 rounded-xl hover:bg-red-500/20 text-red-400 flex items-center gap-2 transition-colors cursor-pointer"
                      >
                        <LogOut className="w-3.5 h-3.5" />
                        <span>Sign Out</span>
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}

          {/* Book A Consult Button (Matching Picture 2) */}
          <button
            onClick={() => {
              if (openConsultationModal) {
                openConsultationModal();
              } else {
                handleNavClick('contact');
              }
            }}
            className="bg-white hover:bg-slate-100 text-slate-950 font-cinzel font-black text-xs uppercase tracking-wider px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-full shadow-md hover:scale-105 transition-all duration-200 shrink-0 cursor-pointer hidden sm:block"
          >
            Book A Consult
          </button>

          {/* Mobile Hamburger Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 sm:p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center lg:hidden transition-colors cursor-pointer shrink-0"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5 text-white" /> : <Menu className="w-5 h-5 text-white" />}
          </button>

        </div>

      </div>

      {/* ── MOBILE MENU POPUP (FLOATING SLEEK CARD BENEATH CAPSULE) ── */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 8, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-auto lg:hidden w-full max-w-sm bg-black/98 backdrop-blur-2xl border border-white/15 rounded-3xl p-4 sm:p-5 shadow-2xl space-y-3 mt-2 max-h-[80vh] overflow-y-auto overscroll-contain"
          >
            {/* Quick Mobile Action: Book Consultation */}
            <div className="pb-1">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  if (openConsultationModal) {
                    openConsultationModal();
                  } else {
                    handleNavClick('contact');
                  }
                }}
                className="w-full min-h-[44px] py-2.5 px-4 rounded-2xl bg-[#a3e635] hover:bg-[#14532d] text-slate-950 hover:text-white font-bold text-xs uppercase tracking-wider flex items-center justify-between transition-all cursor-pointer shadow-lg"
              >
                <span className="font-cinzel font-black">Book A Consultation</span>
                <ArrowRight className="w-4 h-4 stroke-[2.5]" />
              </button>
            </div>

            <div className="space-y-1">
              {navItems.map((item) => {
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`w-full min-h-[44px] text-left py-2.5 px-4 rounded-xl font-bold text-xs uppercase tracking-wider transition-all duration-200 flex items-center justify-between cursor-pointer ${
                      isActive
                        ? 'bg-white text-slate-950 shadow-md font-black'
                        : 'text-slate-300 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive ? (
                      <span className="w-2 h-2 rounded-full bg-slate-950" />
                    ) : item.id === 'assessment' ? (
                      <span className="px-2 py-0.5 rounded-full bg-[#a3e635]/20 text-[#a3e635] text-[9px] font-mono font-bold uppercase tracking-wider border border-[#a3e635]/40">
                        Diagnostic
                      </span>
                    ) : null}
                  </button>
                );
              })}
            </div>

            {/* Mobile Auth & Notification Center Buttons */}
            <div className="pt-2 border-t border-white/10 space-y-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setIsNotificationCenterOpen(true);
                }}
                className="w-full py-2.5 px-4 rounded-xl bg-white/5 hover:bg-white/10 text-slate-200 font-bold text-xs flex items-center justify-between transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-2">
                  <Bell className="w-4 h-4 text-white" />
                  <span>Notification Inbox</span>
                </span>
                {unreadCount > 0 && (
                  <span className="px-2 py-0.5 rounded-full bg-white text-black font-bold text-[10px]">
                    {unreadCount} new
                  </span>
                )}
              </button>

              {!isLoggedIn ? (
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setActiveTab('login');
                    window.location.hash = 'login';
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="w-full py-2.5 px-4 rounded-xl bg-white hover:bg-zinc-200 text-black font-bold text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <User className="w-4 h-4" />
                  <span>Sign In / Register</span>
                </button>
              ) : (
                <div className="space-y-1.5">
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setActiveTab('payment');
                      window.location.hash = 'payment';
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="w-full py-2 px-4 rounded-xl bg-white/5 hover:bg-white/10 text-emerald-400 font-bold text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <CreditCard className="w-4 h-4 text-emerald-400" />
                    <span>Payment Portal</span>
                  </button>

                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      logout();
                    }}
                    className="w-full py-2 px-4 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-400 font-bold text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Sign Out ({currentUser.displayName})</span>
                  </button>
                </div>
              )}

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  if (openConsultationModal) {
                    openConsultationModal();
                  } else {
                    handleNavClick('contact');
                  }
                }}
                className="w-full py-3 bg-white hover:bg-slate-100 text-slate-950 font-cinzel font-black text-xs uppercase tracking-wider rounded-xl shadow-lg text-center cursor-pointer transition-transform duration-200 hover:scale-[1.02]"
              >
                Book A Consult
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </header>
  );
}
