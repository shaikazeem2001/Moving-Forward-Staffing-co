import React, { useState } from 'react';
import { Briefcase, Phone, Mail, MapPin, ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import { FacebookIcon, InstagramIcon, LinkedinIcon } from './SocialIcons';
import { COMPANY_INFO } from '../data/companyData';

export default function Footer({ setActiveTab, openConsultationModal }) {
  const [emailInput, setEmailInput] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (emailInput.trim()) {
      setSubscribed(true);
      setEmailInput('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  const navLinkClick = (id) => {
    setActiveTab(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 border-t border-slate-800 text-white relative overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3 cursor-pointer" onClick={() => navLinkClick('home')}>
              <div className="flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-br from-emerald-600 to-teal-800 text-white shadow-md">
                <Briefcase className="w-5 h-5" />
              </div>
              <span className="font-black text-xl text-white tracking-tight">
                Moving Forward <span className="text-emerald-400">Solutions</span>
              </span>
            </div>

            <p className="text-xs text-slate-200 leading-relaxed max-w-sm font-semibold">
              Connecting talent and organizations with healthcare & construction staffing solutions across Mobile, AL and the Gulf Coast.
            </p>

            <div className="pt-2 flex items-center gap-3">
              <a
                href={COMPANY_INFO.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-slate-900 border border-slate-700 flex items-center justify-center text-white hover:bg-emerald-600 hover:border-emerald-500 transition-colors"
                aria-label="LinkedIn"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
              <a
                href={COMPANY_INFO.socials.facebook}
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-slate-900 border border-slate-700 flex items-center justify-center text-white hover:bg-emerald-600 hover:border-emerald-500 transition-colors"
                aria-label="Facebook"
              >
                <FacebookIcon className="w-4 h-4" />
              </a>
              <a
                href={COMPANY_INFO.socials.instagram}
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-slate-900 border border-slate-700 flex items-center justify-center text-white hover:bg-emerald-600 hover:border-emerald-500 transition-colors"
                aria-label="Instagram"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-black text-sm mb-4 tracking-wide uppercase">Quick Navigation</h3>
            <ul className="space-y-2.5 text-xs font-bold text-slate-300">
              <li>
                <button onClick={() => navLinkClick('home')} className="hover:text-emerald-400 transition-colors">
                  Home
                </button>
              </li>
              <li>
                <button onClick={() => navLinkClick('about')} className="hover:text-emerald-400 transition-colors">
                  About Us
                </button>
              </li>
              <li>
                <button onClick={() => navLinkClick('business-services')} className="hover:text-emerald-400 transition-colors">
                  Business Services
                </button>
              </li>
              <li>
                <button onClick={() => navLinkClick('individual-services')} className="hover:text-emerald-400 transition-colors">
                  Individual Services
                </button>
              </li>
              <li>
                <button onClick={() => navLinkClick('job-board')} className="hover:text-emerald-400 transition-colors">
                  Job Board
                </button>
              </li>
              <li>
                <button onClick={() => navLinkClick('contact')} className="hover:text-emerald-400 transition-colors">
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          {/* Services Offered */}
          <div>
            <h3 className="text-white font-black text-sm mb-4 tracking-wide uppercase">Workforce Solutions</h3>
            <ul className="space-y-2.5 text-xs font-bold text-slate-300">
              <li>
                <button onClick={() => navLinkClick('business-services')} className="hover:text-emerald-400 transition-colors">
                  Healthcare Staffing
                </button>
              </li>
              <li>
                <button onClick={() => navLinkClick('business-services')} className="hover:text-emerald-400 transition-colors">
                  Construction & Trades Staffing
                </button>
              </li>
              <li>
                <button onClick={() => navLinkClick('business-services')} className="hover:text-emerald-400 transition-colors">
                  Workforce Strategy & Consulting
                </button>
              </li>
              <li>
                <button onClick={() => navLinkClick('individual-services')} className="hover:text-emerald-400 transition-colors">
                  Career Coaching
                </button>
              </li>
              <li>
                <button onClick={() => navLinkClick('individual-services')} className="hover:text-emerald-400 transition-colors">
                  Resume Optimization
                </button>
              </li>
            </ul>
          </div>

          {/* Newsletter & Contact */}
          <div className="space-y-4">
            <h3 className="text-white font-black text-sm tracking-wide uppercase">Stay Connected</h3>
            <p className="text-xs text-slate-300 font-semibold">
              Subscribe for regional workforce insights and staffing updates.
            </p>

            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="relative">
                <input
                  type="email"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  placeholder="Enter your email address"
                  required
                  className="w-full bg-slate-900 border border-slate-700 rounded-full px-4 py-2.5 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-emerald-500 transition-colors"
                />
                <button
                  type="submit"
                  className="absolute right-1 top-1 bottom-1 px-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-full text-xs font-black transition-colors flex items-center gap-1"
                >
                  <span>Join</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
              {subscribed && (
                <div className="flex items-center gap-1.5 text-emerald-400 text-xs mt-1 font-bold">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Thank you for subscribing!</span>
                </div>
              )}
            </form>

            <div className="pt-2 space-y-2 text-xs text-slate-300 font-bold">
              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                <span>{COMPANY_INFO.fullAddress}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>{COMPANY_INFO.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>{COMPANY_INFO.email}</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400 font-semibold">
          <p>© {new Date().getFullYear()} {COMPANY_INFO.name}. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5 text-slate-300 font-bold">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Equal Opportunity Employer</span>
            </span>
            <span>Mobile, AL • USA</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
