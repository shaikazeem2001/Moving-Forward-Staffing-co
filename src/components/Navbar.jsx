import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Menu, X, ChevronDown, Sun, Moon, Calendar, Phone } from 'lucide-react';
import { FacebookIcon, InstagramIcon, LinkedinIcon } from './SocialIcons';
import { COMPANY_INFO } from '../data/companyData';
import Skiper26ThemeToggle from './skiper/Skiper26ThemeToggle';

export default function Navbar({ activeTab, setActiveTab, openConsultationModal }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    return document.documentElement.classList.contains('dark');
  });

  const toggleTheme = () => {
    const nextMode = !isDarkMode;
    setIsDarkMode(nextMode);
    if (nextMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const handleNavClick = (id) => {
    setActiveTab(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="absolute top-0 left-0 right-0 z-50 transition-all duration-300 px-3 sm:px-6 pt-2 pb-1 bg-transparent">
      
      {/* SHIFT FRACTIONAL FLOATING PILL NAVBAR CONTAINER (EXPLICIT PRISTINE WHITE IN BOTH LIGHT & DARK THEMES) */}
      <div 
        className="max-w-6xl mx-auto rounded-full pristine-white-navbar border border-slate-200/90 shadow-md py-2.5 px-2 sm:px-3 transition-all duration-300"
        style={{ backgroundColor: '#ffffff', color: '#0f172a' }}
      >
        <div className="flex items-center justify-between">
          
          {/* Brand Logo */}
          <motion.div
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center cursor-pointer shrink-0 py-1"
            onClick={() => handleNavClick('home')}
          >
            <img
              src="/team/Brand Identity/Logo Family/MFSC LOGO WITHOUT BACKGROUND.PNG"
              alt="Moving Forward Solutions Co. Logo"
              className="h-20 sm:h-24 md:h-28 lg:h-36 max-h-36 w-auto object-contain drop-shadow-md"
            />
          </motion.div>

          {/* Center Navigation Links */}
          <div className="hidden lg:flex items-center gap-7">
            
            {/* About Link */}
            <button
              onClick={() => handleNavClick('about')}
              className={`text-xs sm:text-sm font-bold flex items-center gap-1 transition-colors cursor-pointer nav-text-item ${
                activeTab === 'about'
                  ? 'text-emerald-700 font-black'
                  : 'text-slate-800 hover:text-emerald-700'
              }`}
              style={{ color: activeTab === 'about' ? '#047857' : '#1e293b' }}
            >
              <span>About</span>
              <ChevronDown className="w-3.5 h-3.5 opacity-70" />
            </button>

            {/* Services Dropdown Trigger */}
            <div className="relative group">
              <button
                onClick={() => handleNavClick('business-services')}
                className={`text-xs sm:text-sm font-bold flex items-center gap-1 transition-colors cursor-pointer nav-text-item ${
                  activeTab === 'business-services' || activeTab === 'individual-services'
                    ? 'text-emerald-700 font-black'
                    : 'text-slate-800 hover:text-emerald-700'
                }`}
                style={{ color: (activeTab === 'business-services' || activeTab === 'individual-services') ? '#047857' : '#1e293b' }}
              >
                <span>Services</span>
                <ChevronDown className="w-3.5 h-3.5 opacity-70 transition-transform group-hover:rotate-180" />
              </button>

              {/* Hover Dropdown Menu */}
              <div 
                className="absolute top-full left-0 mt-2 w-56 p-2 rounded-2xl border border-slate-200 shadow-xl opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto transition-all duration-200 z-50"
                style={{ backgroundColor: '#ffffff', color: '#0f172a' }}
              >
                <button
                  onClick={() => handleNavClick('business-services')}
                  className="w-full text-left px-4 py-2.5 rounded-xl text-xs font-bold text-slate-800 hover:bg-emerald-50 hover:text-emerald-700 transition-colors"
                  style={{ color: '#1e293b' }}
                >
                  Business Staffing Services
                </button>
                <button
                  onClick={() => handleNavClick('individual-services')}
                  className="w-full text-left px-4 py-2.5 rounded-xl text-xs font-bold text-slate-800 hover:bg-emerald-50 hover:text-emerald-700 transition-colors"
                  style={{ color: '#1e293b' }}
                >
                  Individual Career Coaching
                </button>
              </div>
            </div>

            {/* Contact Link */}
            <button
              onClick={() => handleNavClick('contact')}
              className={`text-xs sm:text-sm font-bold transition-colors cursor-pointer nav-text-item ${
                activeTab === 'contact'
                  ? 'text-emerald-700 font-black'
                  : 'text-slate-800 hover:text-emerald-700'
              }`}
              style={{ color: activeTab === 'contact' ? '#047857' : '#1e293b' }}
            >
              Contact
            </button>

            {/* Careers / Job Board Link */}
            <button
              onClick={() => handleNavClick('job-board')}
              className={`text-xs sm:text-sm font-bold transition-colors cursor-pointer nav-text-item ${
                activeTab === 'job-board'
                  ? 'text-emerald-700 font-black'
                  : 'text-slate-800 hover:text-emerald-700'
              }`}
              style={{ color: activeTab === 'job-board' ? '#047857' : '#1e293b' }}
            >
              Careers
            </button>

          </div>

          {/* Right Section: Social Icons + Skiper26 Theme Toggle + Discovery CTA Button */}
          <div className="hidden sm:flex items-center gap-4 shrink-0">
            
            {/* Social Icons */}
            <div className="hidden md:flex items-center gap-3 text-slate-600">
              <a
                href={COMPANY_INFO.socials.facebook}
                target="_blank"
                rel="noreferrer"
                className="hover:text-emerald-700 transition-colors p-1 social-icon-item"
                title="Facebook"
                style={{ color: '#475569' }}
              >
                <FacebookIcon className="w-4 h-4" />
              </a>
              <a
                href={COMPANY_INFO.socials.instagram}
                target="_blank"
                rel="noreferrer"
                className="hover:text-emerald-700 transition-colors p-1 social-icon-item"
                title="Instagram"
                style={{ color: '#475569' }}
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a
                href={COMPANY_INFO.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="hover:text-emerald-700 transition-colors p-1 social-icon-item"
                title="LinkedIn"
                style={{ color: '#475569' }}
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
            </div>

            {/* Skiper UI Theme Toggle Component */}
            <Skiper26ThemeToggle isDarkMode={isDarkMode} toggleTheme={toggleTheme} />

            {/* Shift Fractional Style Emerald CTA Button */}
            <button
              onClick={() => handleNavClick('contact')}
              className="px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-black text-[11px] sm:text-xs uppercase tracking-wider shadow-md hover:shadow-lg hover:scale-105 transition-all duration-200 whitespace-nowrap cursor-pointer"
            >
              BOOK A DISCOVERY CALL
            </button>

          </div>

          {/* Mobile Menu Hamburger */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              className="p-2 rounded-full border border-slate-200 bg-slate-50 text-slate-700"
            >
              {isDarkMode ? <Sun className="w-4 h-4 text-amber-500" /> : <Moon className="w-4 h-4 text-slate-800" />}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl bg-slate-100 text-slate-900"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden max-w-7xl mx-auto mt-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-5 space-y-4 shadow-2xl animate-in slide-in-from-top-3 duration-200 text-slate-900 dark:text-white">
          <div className="space-y-2">
            <button
              onClick={() => handleNavClick('home')}
              className="w-full text-left px-4 py-2.5 rounded-xl font-bold text-sm hover:bg-emerald-50 dark:hover:bg-slate-800"
            >
              Home
            </button>
            <button
              onClick={() => handleNavClick('about')}
              className="w-full text-left px-4 py-2.5 rounded-xl font-bold text-sm hover:bg-emerald-50 dark:hover:bg-slate-800"
            >
              About
            </button>
            <button
              onClick={() => handleNavClick('business-services')}
              className="w-full text-left px-4 py-2.5 rounded-xl font-bold text-sm hover:bg-emerald-50 dark:hover:bg-slate-800"
            >
              Business Services
            </button>
            <button
              onClick={() => handleNavClick('individual-services')}
              className="w-full text-left px-4 py-2.5 rounded-xl font-bold text-sm hover:bg-emerald-50 dark:hover:bg-slate-800"
            >
              Individual Services
            </button>
            <button
              onClick={() => handleNavClick('contact')}
              className="w-full text-left px-4 py-2.5 rounded-xl font-bold text-sm hover:bg-emerald-50 dark:hover:bg-slate-800"
            >
              Contact
            </button>
            <button
              onClick={() => handleNavClick('job-board')}
              className="w-full text-left px-4 py-2.5 rounded-xl font-bold text-sm hover:bg-emerald-50 dark:hover:bg-slate-800"
            >
              Careers
            </button>
          </div>

          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-3">
            <div className="flex items-center justify-center gap-5 text-slate-600 dark:text-slate-300 py-1">
              <a href={COMPANY_INFO.socials.facebook} target="_blank" rel="noreferrer"><FacebookIcon className="w-5 h-5" /></a>
              <a href={COMPANY_INFO.socials.instagram} target="_blank" rel="noreferrer"><InstagramIcon className="w-5 h-5" /></a>
              <a href={COMPANY_INFO.socials.linkedin} target="_blank" rel="noreferrer"><LinkedinIcon className="w-5 h-5" /></a>
            </div>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                handleNavClick('contact');
              }}
              className="w-full py-3.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-black text-xs uppercase tracking-wider shadow-lg text-center"
            >
              BOOK A DISCOVERY CALL
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
