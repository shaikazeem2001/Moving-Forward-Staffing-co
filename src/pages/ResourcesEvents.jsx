import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Download, 
  Calendar, 
  MapPin, 
  Clock, 
  User, 
  ExternalLink, 
  CheckCircle2, 
  ArrowRight, 
  Building2, 
  Handshake, 
  BookOpen,
  X
} from 'lucide-react';
import { 
  BLUEPRINT_RESOURCES, 
  BLUEPRINT_EVENTS, 
  BLUEPRINT_PARTNERS, 
  COMPANY_INFO 
} from '../data/companyData';

const DARK = '#0a0a0c';
const CARD_BG = '#121214';

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.7 }
};

export default function ResourcesEvents({ setActiveTab, openConsultationModal }) {
  const [downloadModalItem, setDownloadModalItem] = useState(null);
  const [downloadEmail, setDownloadEmail] = useState('');
  const [downloadSubmitted, setDownloadSubmitted] = useState(false);
  const [rsvpEvent, setRsvpEvent] = useState(null);
  const [rsvpSubmitted, setRsvpSubmitted] = useState(false);

  const handleDownloadSubmit = (e) => {
    e.preventDefault();
    setDownloadSubmitted(true);
    setTimeout(() => {
      // Simulate file download trigger
      const link = document.createElement('a');
      link.href = '#';
      link.setAttribute('download', downloadModalItem?.downloadName || 'MFSC_Resource.pdf');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }, 1200);
  };

  const closeDownloadModal = () => {
    setDownloadModalItem(null);
    setDownloadSubmitted(false);
    setDownloadEmail('');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4 }}
      className="min-h-screen pb-28 bg-[#000000] text-zinc-100 bg-luxury-grid-dark"
    >
      {/* ── 1. HERO HEADER (EXECUTIVE BLACK & WHITE) ── */}
      <section className="relative pt-36 sm:pt-44 lg:pt-52 pb-16 text-center overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" style={{
          background: `radial-gradient(ellipse 70% 50% at 50% 0%, rgba(255,255,255,0.06) 0%, transparent 70%)`
        }} />

        <motion.div {...fadeUp} className="max-w-4xl mx-auto px-6 relative z-10 space-y-6">
          <div className="flex items-center justify-center gap-3">
            <span className="luxury-pill-badge">
              Knowledge Hub &bull; Community Network
            </span>
          </div>

          <h1 className="font-serif-luxury text-4xl sm:text-6xl lg:text-7xl leading-tight text-white tracking-tight">
            Resources, Events &amp;<br />
            <span className="text-zinc-400">Strategic Partners</span>
          </h1>

          <p className="text-sm sm:text-base leading-relaxed max-w-2xl mx-auto text-zinc-400">
            Empowering our community through knowledge, networking, and collaborative ecosystem partnerships. Access complimentary playbooks, attend high-impact workshops, and connect with regional leaders.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 pt-2">
            <a 
              href="#resources-grid"
              className="luxury-btn-primary w-full sm:w-auto text-center justify-center cursor-pointer"
            >
              Browse Free Resources
            </a>
            <a 
              href="#upcoming-events"
              className="luxury-btn-secondary w-full sm:w-auto text-center justify-center cursor-pointer"
            >
              View Upcoming Events
            </a>
          </div>
        </motion.div>
      </section>

      {/* ── 2. FEATURED FREE RESOURCES ASYMMETRIC BENTO GRID (Image 5 style) ── */}
      <section id="resources-grid" className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-10 pt-6 pb-12 sm:pb-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-12 gap-4 border-b border-white/10 pb-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <BookOpen className="w-4 h-4 text-white" />
              <span className="font-mono text-xs tracking-[0.2em] uppercase text-zinc-400">
                Complimentary Tools
              </span>
            </div>
            <h2 className="font-serif-luxury text-2xl sm:text-4xl text-white">
              Featured Free Resources Grid
            </h2>
          </div>
          <p className="text-xs sm:text-sm max-w-md text-zinc-400">
            Downloadable career guides, workforce stability checklists, and development worksheets designed by MFSC specialists.
          </p>
        </div>

        {/* Uneven Organic Bento Grid (Image 3 Geometric Architecture) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {BLUEPRINT_RESOURCES.map((res, idx) => {
            // Asymmetric uneven geometry inspired by Image 3
            const configs = [
              {
                colSpan: 'lg:col-span-7',
                shape: 'rounded-2xl sm:rounded-tl-[64px] sm:rounded-tr-3xl sm:rounded-bl-3xl sm:rounded-br-[48px]',
                bg: 'bg-gradient-to-br from-[#121216] via-[#0d0d10] to-[#08080a]',
                num: '01',
                arrow: '→',
              },
              {
                colSpan: 'lg:col-span-5',
                shape: 'rounded-2xl sm:rounded-tr-[72px] sm:rounded-tl-3xl sm:rounded-bl-[56px] sm:rounded-br-3xl',
                bg: 'bg-gradient-to-br from-[#16161c] via-[#0e0e12] to-[#0a0a0d]',
                num: '02',
                arrow: '→',
              },
              {
                colSpan: 'lg:col-span-5',
                shape: 'rounded-2xl sm:rounded-bl-[72px] sm:rounded-tl-3xl sm:rounded-tr-[48px] sm:rounded-br-3xl',
                bg: 'bg-gradient-to-br from-[#14141a] via-[#0d0d11] to-[#09090c]',
                num: '03',
                arrow: '↓',
              },
              {
                colSpan: 'lg:col-span-7',
                shape: 'rounded-2xl sm:rounded-tl-3xl sm:rounded-bl-3xl sm:rounded-tr-3xl sm:rounded-br-[88px]',
                bg: 'bg-gradient-to-br from-[#181820] via-[#0f0f14] to-[#0a0a0e]',
                num: '04',
                arrow: '→',
              },
            ];

            const cfg = configs[idx % configs.length];

            return (
              <motion.div
                key={res.id}
                {...fadeUp}
                whileHover={{ y: -6, scale: 1.01 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className={`${cfg.colSpan} ${cfg.shape} ${cfg.bg} p-5 sm:p-10 border border-white/10 hover:border-white/35 flex flex-col justify-between relative overflow-hidden transition-all shadow-2xl group text-left`}
              >
                {/* Corner Number & Direction Indicator (Image 3 Style) */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-white px-2.5 py-1 rounded-full bg-white/10 border border-white/15">
                      {cfg.num}
                    </span>
                    <span className="font-mono text-xs text-zinc-400 group-hover:text-white transition-colors">
                      {cfg.arrow}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono tracking-widest uppercase font-semibold text-zinc-300 bg-white/5 border border-white/10 px-3 py-1 rounded-full">
                      {res.category}
                    </span>
                    <span className="text-xs text-zinc-400 font-mono hidden sm:inline">
                      {res.format}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="space-y-3 relative z-10 mb-8">
                  <h3 className="font-serif-luxury text-xl sm:text-3xl font-medium leading-snug text-white group-hover:text-zinc-100 transition-colors">
                    {res.title}
                  </h3>

                  <p className="text-xs sm:text-sm leading-relaxed text-zinc-400 font-sans max-w-xl">
                    {res.description}
                  </p>
                </div>

                {/* Footer Strip */}
                <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 relative z-10">
                  <div className="flex items-center gap-2 text-[11px] text-zinc-400 font-mono">
                    <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                    <span>Direct PDF Instant Access</span>
                  </div>

                  <button
                    onClick={() => setDownloadModalItem(res)}
                    className="w-full sm:w-auto px-5 py-2.5 rounded-full bg-white hover:bg-zinc-200 text-black text-xs font-bold font-mono uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-md transition-all group-hover:scale-105"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download</span>
                  </button>
                </div>

                {/* Subtle Inner Glow on Hover */}
                <div className="absolute inset-0 bg-gradient-to-tr from-white/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* ── 3. UPCOMING EVENTS & WORKSHOPS CALENDAR (EXECUTIVE B&W BENTO) ── */}
      <section id="upcoming-events" className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-10 py-12 sm:py-16">
        <div className="p-5 sm:p-10 lg:p-12 rounded-2xl sm:rounded-[32px] border border-white/10 relative overflow-hidden bg-[#0a0a0c] shadow-2xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-10 gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Calendar className="w-4 h-4 text-white" />
                <span className="font-mono text-xs tracking-[0.2em] uppercase text-zinc-400">
                  Calendar &bull; Masterclasses
                </span>
              </div>
              <h2 className="font-serif-luxury text-2xl sm:text-4xl text-white">
                Upcoming Events &amp; Workshops
              </h2>
            </div>
            <p className="text-xs sm:text-sm max-w-md text-zinc-400">
              Interactive schedule for monthly member check-ins, skill-building workshops, and employer networking sessions.
            </p>
          </div>

          <div className="space-y-4 sm:space-y-6">
            {BLUEPRINT_EVENTS.map((evt) => (
              <motion.div
                key={evt.id}
                whileHover={{ y: -2 }}
                className="p-5 sm:p-8 rounded-2xl sm:rounded-[28px] border border-white/10 hover:border-white/20 transition-all bg-[#111114]"
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                  <div className="space-y-3 flex-1">
                    <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                      <span className="luxury-pill-badge">
                        {evt.type}
                      </span>
                      <span className="text-xs font-semibold text-zinc-300 flex items-center gap-1.5 font-mono">
                        <Clock className="w-3.5 h-3.5 text-zinc-400" />
                        {evt.time}
                      </span>
                    </div>

                    <h3 className="font-serif-luxury text-xl sm:text-2xl font-medium text-white">
                      {evt.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed max-w-3xl">
                      {evt.description}
                    </p>

                    <div className="flex flex-wrap items-center gap-y-2 gap-x-6 text-xs text-zinc-400 pt-1">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-zinc-400" />
                        <span className="text-zinc-200">{evt.date}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-zinc-400" />
                        <span>{evt.location}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <User className="w-3.5 h-3.5 text-zinc-400" />
                        <span className="text-zinc-300">Lead: {evt.speaker}</span>
                      </div>
                    </div>
                  </div>

                  <div className="shrink-0 flex flex-col sm:flex-row lg:flex-col gap-2.5 sm:gap-3 w-full sm:w-auto">
                    <button
                      onClick={() => setRsvpEvent(evt)}
                      className="luxury-btn-primary w-full sm:w-auto justify-center px-6 py-3 cursor-pointer shadow-md"
                    >
                      RSVP / Join
                    </button>
                    <button
                      onClick={() => {
                        if (openConsultationModal) openConsultationModal();
                      }}
                      className="luxury-btn-secondary w-full sm:w-auto justify-center px-6 py-3 cursor-pointer"
                    >
                      Inquire
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4. OUR EMPLOYER & ECOSYSTEM PARTNERS (ASYMMETRIC BENTO) ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-10 py-12 sm:py-16">
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14 space-y-4">
          <div className="flex items-center justify-center gap-3">
            <span className="luxury-pill-badge">
              Collaborative Alliances
            </span>
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-5xl text-white">
            Our Employer &amp; Ecosystem Partners
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400">
            Showcase of visionary Gulf Coast and national organizations collaborating with MFSC to create meaningful work, strengthen businesses, and move communities forward.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {BLUEPRINT_PARTNERS.map((partner) => (
            <motion.div
              key={partner.name}
              {...fadeUp}
              whileHover={{ y: -4 }}
              className="p-5 sm:p-8 rounded-2xl sm:rounded-[28px] border border-white/10 hover:border-white/20 bg-[#0d0d10] flex flex-col justify-between relative overflow-hidden transition-all shadow-xl"
            >
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center border border-white/15 bg-white/5 text-white">
                  <Building2 className="w-6 h-6" />
                </div>

                <div>
                  <span className="font-mono text-[10px] tracking-wider uppercase block text-zinc-400 font-bold">
                    {partner.type}
                  </span>
                  <h3 className="font-serif-luxury text-xl font-bold mt-1 text-white">
                    {partner.name}
                  </h3>
                  <div className="flex items-center gap-1.5 text-xs text-zinc-400 mt-1">
                    <MapPin className="w-3 h-3 text-zinc-400" />
                    <span>{partner.city}</span>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed border-t border-white/10 pt-4">
                  {partner.role}
                </p>
              </div>

              <div className="pt-6 mt-6 flex items-center justify-between text-xs text-zinc-400 font-mono">
                <span className="tracking-wider uppercase">Active Alliance</span>
                <CheckCircle2 className="w-4 h-4 text-zinc-300" />
              </div>
            </motion.div>
          ))}

          {/* Become a Partner Callout Card */}
          <motion.div
            {...fadeUp}
            whileHover={{ y: -4 }}
            className="p-6 sm:p-8 rounded-2xl sm:rounded-[32px] border border-white/20 bg-[#141418] flex flex-col justify-between text-center items-center relative overflow-hidden shadow-2xl"
          >
            <div className="space-y-4 my-auto">
              <div className="w-14 h-14 rounded-full mx-auto flex items-center justify-center border border-white/20 bg-white/10 text-white">
                <Handshake className="w-7 h-7" />
              </div>
              <h3 className="font-serif-luxury text-2xl font-bold text-white">
                Partner With MFSC
              </h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Looking to expand your talent pipeline, establish corporate apprenticeship pathways, or explore ecosystem synergies?
              </p>
            </div>

            <button
              onClick={() => {
                if (setActiveTab) setActiveTab('contact');
                else if (openConsultationModal) openConsultationModal();
              }}
              className="mt-6 w-full py-3.5 luxury-btn-primary flex items-center justify-center gap-2 cursor-pointer shadow-xl"
            >
              <span>Explore Partnership</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        </div>
      </section>

      {/* ── DOWNLOAD RESOURCE MODAL (B&W LUXURY) ── */}
      <AnimatePresence>
        {downloadModalItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/85 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-lg p-5 sm:p-8 rounded-2xl sm:rounded-[28px] border border-white/15 relative shadow-2xl bg-[#0d0d10] max-h-[90vh] overflow-y-auto"
            >
              <button 
                onClick={closeDownloadModal}
                className="absolute top-5 right-5 p-2 rounded-full text-zinc-400 hover:text-white hover:bg-white/10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              {!downloadSubmitted ? (
                <div className="space-y-5">
                  <div className="flex items-center gap-2">
                    <Download className="w-5 h-5 text-white" />
                    <span className="font-mono text-xs tracking-[0.2em] uppercase text-zinc-400">
                      Complimentary Download
                    </span>
                  </div>

                  <h3 className="font-serif-luxury text-2xl font-bold text-white">
                    {downloadModalItem.title}
                  </h3>

                  <p className="text-xs text-zinc-400 leading-relaxed">
                    Enter your email to receive an instant download link to this proprietary MFSC guide and be notified of future tool updates.
                  </p>

                  <form onSubmit={handleDownloadSubmit} className="space-y-4 pt-2">
                    <div>
                      <label className="block text-[11px] font-mono tracking-wider uppercase mb-1.5 text-zinc-400">
                        Work / Professional Email Address
                      </label>
                      <input 
                        type="email"
                        required
                        value={downloadEmail}
                        onChange={(e) => setDownloadEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-white transition-colors"
                      />
                    </div>

                    <button
                      type="submit"
                      className="luxury-btn-primary w-full py-3.5 flex items-center justify-center gap-2 cursor-pointer shadow-lg"
                    >
                      <Download className="w-4 h-4" />
                      <span>Download Guide Now</span>
                    </button>
                  </form>
                </div>
              ) : (
                <div className="py-8 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full mx-auto flex items-center justify-center border border-white/20 bg-white/10 text-white">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="font-serif-luxury text-2xl text-white">
                    Download Initialized!
                  </h3>
                  <p className="text-xs text-zinc-400 max-w-sm mx-auto">
                    Your copy of <span className="text-white font-medium">{downloadModalItem.downloadName}</span> has been generated and sent to <span className="text-white font-medium">{downloadEmail}</span>.
                  </p>
                  <button
                    onClick={closeDownloadModal}
                    className="mt-4 px-6 py-2.5 rounded-full text-xs font-mono uppercase tracking-wider border border-white/20 text-zinc-300 hover:text-white hover:bg-white/5 cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ── EVENT RSVP MODAL (B&W LUXURY) ── */}
      <AnimatePresence>
        {rsvpEvent && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/85 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-lg p-8 rounded-[28px] border border-white/15 relative shadow-2xl bg-[#0d0d10]"
            >
              <button 
                onClick={() => { setRsvpEvent(null); setRsvpSubmitted(false); }}
                className="absolute top-5 right-5 p-2 rounded-full text-zinc-400 hover:text-white hover:bg-white/10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              {!rsvpSubmitted ? (
                <div className="space-y-5">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-white" />
                    <span className="font-mono text-xs tracking-[0.2em] uppercase text-zinc-400">
                      Event Registration
                    </span>
                  </div>

                  <h3 className="font-serif-luxury text-2xl font-bold text-white">
                    {rsvpEvent.title}
                  </h3>

                  <div className="p-4 rounded-xl border border-white/10 space-y-1.5 text-xs text-zinc-300 bg-white/5">
                    <p><strong className="text-white">Date:</strong> {rsvpEvent.date}</p>
                    <p><strong className="text-white">Time:</strong> {rsvpEvent.time}</p>
                    <p><strong className="text-white">Location:</strong> {rsvpEvent.location}</p>
                  </div>

                  <form onSubmit={(e) => { e.preventDefault(); setRsvpSubmitted(true); }} className="space-y-4">
                    <div>
                      <label className="block text-[11px] font-mono tracking-wider uppercase mb-1 text-zinc-400">Your Full Name</label>
                      <input 
                        type="text"
                        required
                        placeholder="John Doe"
                        className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-white transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-mono tracking-wider uppercase mb-1 text-zinc-400">Email Address</label>
                      <input 
                        type="email"
                        required
                        placeholder="john@example.com"
                        className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-white transition-colors"
                      />
                    </div>
                    <button
                      type="submit"
                      className="luxury-btn-primary w-full py-3.5 flex items-center justify-center cursor-pointer shadow-lg"
                    >
                      Confirm Event RSVP
                    </button>
                  </form>
                </div>
              ) : (
                <div className="py-8 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full mx-auto flex items-center justify-center border border-white/20 bg-white/10 text-white">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="font-serif-luxury text-2xl text-white">
                    RSVP Confirmed!
                  </h3>
                  <p className="text-xs text-zinc-400 max-w-sm mx-auto">
                    We have reserved your seat for <span className="text-white font-medium">{rsvpEvent.title}</span>. Calendar invitation and event link sent to your inbox.
                  </p>
                  <button
                    onClick={() => { setRsvpEvent(null); setRsvpSubmitted(false); }}
                    className="mt-4 px-6 py-2.5 rounded-full text-xs font-mono uppercase tracking-wider border border-white/20 text-zinc-300 hover:text-white hover:bg-white/5 cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

