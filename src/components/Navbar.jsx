import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Menu, X, ArrowRight, Briefcase, Calendar, ChevronRight, Sun, Moon } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';

export default function Navbar({ activeTab, setActiveTab, openConsultationModal }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    return document.documentElement.classList.contains('dark');
  });

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 15) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    const nextMode = !isDarkMode;
    setIsDarkMode(nextMode);
    if (nextMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { id: 'business-services', label: 'Business Services' },
    { id: 'individual-services', label: 'Individual Services' },
    { id: 'job-board', label: 'Job Board' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleNavClick = (id) => {
    setActiveTab(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isHomePageOverImage = activeTab === 'home' && !isScrolled && !isDarkMode;

  return (
    <header className="sticky top-0 z-50 transition-all duration-300 px-3 sm:px-6 pt-3 pb-2">
      
      {/* Dynamic Floating Glass Navbar Container */}
      <div className={`max-w-7xl mx-auto rounded-full transition-all duration-300 ${
        isDarkMode
          ? 'bg-slate-900/95 backdrop-blur-md border border-slate-700 shadow-2xl py-3 px-5 sm:px-8 text-white'
          : isHomePageOverImage
          ? 'bg-slate-950/85 backdrop-blur-md border border-slate-700/60 shadow-2xl py-3 px-5 sm:px-8 text-white'
          : isScrolled 
          ? 'bg-white/95 backdrop-blur-md shadow-xl shadow-slate-900/10 border border-slate-200 py-3 px-5 sm:px-8 text-black' 
          : 'bg-white shadow-md border border-slate-200 py-3.5 px-5 sm:px-8 text-black'
      }`}>
        <div className="flex items-center justify-between">
          
          {/* Prominent Brand Logo - Dynamic Theme Logo with Spring Hover Animation */}
          <motion.div
            whileHover={{ scale: 1.30 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 650, damping: 15 }}
            className="flex items-center cursor-pointer group shrink-0 py-1"
            onClick={() => handleNavClick('home')}
          >
            <img
              src={
                isDarkMode
                  ? "/team/Brand Identity/Logo Family/MFSC LOGO WITH BACKGROUND.PNG"
                  : "/team/Brand Identity/Logo Family/MFSC LOGO WITHOUT BACKGROUND.PNG"
              }
              alt="Moving Forward Solutions Co. Logo"
              className={`h-24 sm:h-28 md:h-36 lg:h-44 max-h-44 w-auto object-contain transition-all duration-150 drop-shadow-xl group-hover:drop-shadow-2xl ${
                isDarkMode ? 'rounded-2xl shadow-md' : ''
              }`}
            />
          </motion.div>

          {/* Desktop Links with Fast & Dramatically Larger Hover Font Effect */}
          <div className="hidden lg:flex items-center gap-2 bg-transparent p-0">
            {navLinks.map((link) => {
              const isActive = activeTab === link.id;
              return (
                <motion.button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  whileHover={{ scale: 1.38, y: -2 }}
                  whileTap={{ scale: 0.92 }}
                  transition={{ type: "spring", stiffness: 700, damping: 14 }}
                  className={`px-4 py-2.5 rounded-full text-xs sm:text-sm font-black transition-all duration-100 whitespace-nowrap ${
                    isActive 
                      ? 'bg-emerald-700 text-white shadow-xl shadow-emerald-700/40 font-black scale-105 border border-emerald-500/30' 
                      : isHomePageOverImage || isDarkMode
                      ? 'text-slate-100 hover:text-white hover:bg-emerald-600/30 hover:shadow-lg'
                      : 'text-black hover:text-emerald-950 hover:bg-emerald-100 hover:shadow-md'
                  }`}
                >
                  {link.label}
                </motion.button>
              );
            })}
          </div>

          {/* Action Buttons & Quick Contact & Theme Toggle */}
          <div className="hidden sm:flex items-center gap-2.5 shrink-0">
            
            {/* Dark/White Theme Toggle Icon Button */}
            <button
              type="button"
              onClick={toggleTheme}
              className={`p-2 rounded-full border transition-all duration-300 hover:scale-110 active:scale-95 shadow-md flex items-center justify-center ${
                isDarkMode
                  ? 'bg-slate-800 text-amber-300 border-amber-400/40 hover:bg-slate-700'
                  : 'bg-slate-100 text-slate-800 border-slate-300 hover:bg-emerald-100'
              }`}
              title={isDarkMode ? 'Switch to Light Theme' : 'Switch to Dark Theme'}
            >
              {isDarkMode ? (
                <Sun className="w-4.5 h-4.5 text-amber-400" />
              ) : (
                <Moon className="w-4.5 h-4.5 text-slate-800" />
              )}
            </button>

            <a 
              href={`tel:${COMPANY_INFO.phone}`} 
              className={`text-xs font-bold px-3 py-1.5 rounded-full transition-colors hidden xl:flex items-center gap-1.5 border ${
                isHomePageOverImage
                  ? 'bg-slate-800/80 text-emerald-300 border-slate-700 hover:bg-slate-800'
                  : 'text-emerald-900 bg-emerald-50 hover:bg-emerald-100 border-emerald-200'
              }`}
            >
              <Phone className="w-3.5 h-3.5 text-emerald-400" />
              <span>{COMPANY_INFO.phone}</span>
            </a>

            <button
              onClick={openConsultationModal}
              className="px-4.5 py-2 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs shadow-md hover:shadow-xl hover:scale-105 transition-all duration-200 flex items-center gap-1.5 group whitespace-nowrap border border-emerald-500/30"
            >
              <Calendar className="w-3.5 h-3.5 text-white" />
              <span className="text-white">Schedule Call</span>
              <ArrowRight className="w-3.5 h-3.5 text-white group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 rounded-full border transition-colors ${
                isHomePageOverImage
                  ? 'bg-slate-800 text-white border-slate-700 hover:bg-slate-700'
                  : 'bg-emerald-50 text-black border-emerald-200 hover:bg-emerald-100'
              }`}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Apple Floating Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden max-w-7xl mx-auto mt-2 bg-white border border-slate-200 rounded-3xl p-5 space-y-3 shadow-2xl animate-in slide-in-from-top-4 duration-200">
          <div className="space-y-1.5">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`w-full text-left px-5 py-3 rounded-2xl text-xs font-bold flex items-center justify-between transition-colors ${
                  activeTab === link.id
                    ? 'bg-emerald-700 text-white shadow-md'
                    : 'text-black hover:bg-emerald-50'
                }`}
              >
                <span>{link.label}</span>
                <ChevronRight className={`w-4 h-4 ${activeTab === link.id ? 'text-white' : 'text-slate-400'}`} />
              </button>
            ))}
          </div>

          <div className="pt-3 border-t border-slate-100 space-y-2">
            <a
              href={`tel:${COMPANY_INFO.phone}`}
              className="w-full py-3 rounded-2xl bg-emerald-50 text-black font-bold text-xs flex items-center justify-center gap-2 border border-emerald-200"
            >
              <Phone className="w-4 h-4 text-emerald-700" />
              <span>Call: {COMPANY_INFO.phone}</span>
            </a>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                openConsultationModal();
              }}
              className="w-full py-3.5 rounded-2xl bg-emerald-700 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg"
            >
              <Calendar className="w-4 h-4 text-white" />
              <span className="text-white">Schedule Strategy Call</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
