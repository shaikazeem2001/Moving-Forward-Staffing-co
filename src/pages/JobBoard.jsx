import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, MapPin, DollarSign, Briefcase, ChevronRight, CheckCircle2, ArrowRight } from 'lucide-react';
import { SAMPLE_JOBS } from '../data/companyData';
import JobApplicationModal from '../components/JobApplicationModal';

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.7 }
};

export default function JobBoard() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeJobForApplication, setActiveJobForApplication] = useState(null);
  const [selectedJobDetail, setSelectedJobDetail] = useState(SAMPLE_JOBS[0]);

  const categories = ['All', 'Healthcare', 'Construction'];

  const filteredJobs = SAMPLE_JOBS.filter((job) => {
    const matchesCategory = selectedCategory === 'All' || job.category === selectedCategory;
    const matchesSearch =
      job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.location.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen pb-28 bg-[#000000] text-white">

      {/* ── HERO ── */}
      <section className="relative pt-36 sm:pt-44 lg:pt-48 pb-16 text-center overflow-hidden">
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,rgba(255,255,255,0.06)_0%,transparent_70%)]" />

        <motion.div {...fadeUp} className="max-w-4xl mx-auto px-6 relative z-10 space-y-6">
          <div className="flex items-center justify-center gap-4">
            <div className="h-px flex-1 max-w-[80px] bg-gradient-to-r from-transparent to-white/30" />
            <span className="luxury-pill-badge flex items-center gap-2">
              <Briefcase className="w-3.5 h-3.5 text-zinc-400" />
              MFSC Careers Portal
            </span>
            <div className="h-px flex-1 max-w-[80px] bg-gradient-to-l from-transparent to-white/30" />
          </div>

          <h1 className="font-serif-luxury text-4xl sm:text-6xl text-white tracking-tight leading-tight">
            Explore Open Positions &<br />
            <span className="italic font-light text-zinc-300">Talent Opportunities</span>
          </h1>

          <p className="text-sm sm:text-base leading-relaxed max-w-2xl mx-auto text-zinc-400 font-sans">
            Find your next healthcare or construction job placement with our partner organizations
            in Mobile, AL and along the Gulf Coast.
          </p>
        </motion.div>
      </section>

      {/* ── SEARCH & FILTER BAR (LUXURY BENTO POD) ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-10">
        <div className="p-3.5 sm:p-5 rounded-2xl sm:rounded-[32px] border border-white/10 bg-[#0a0a0c] shadow-xl flex flex-col md:flex-row items-center justify-between gap-4">

          {/* Search Input */}
          <div className="relative w-full md:w-96">
            <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by job title, skill, or location..."
              className="w-full rounded-full pl-11 pr-5 py-3 text-xs bg-[#111114] border border-white/10 text-white placeholder-zinc-500 focus:outline-none focus:border-white/30 transition-all font-sans"
            />
          </div>

          {/* Category tabs */}
          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto scrollbar-none pb-1 sm:pb-0">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs font-mono tracking-wider uppercase transition-all shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-white text-black font-semibold shadow-md'
                      : 'bg-white/5 border border-white/10 text-zinc-400 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── MAIN ASYMMETRIC BENTO LAYOUT (7:5 SPLIT) ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-10 mt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">

          {/* Job listings (7 cols) */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between px-2 text-xs font-mono uppercase tracking-wider text-zinc-500">
              <span>Showing {filteredJobs.length} Available Positions</span>
              <span className="hidden sm:inline">Updated Regularly</span>
            </div>

            {filteredJobs.length > 0 ? (
              filteredJobs.map((job, jIdx) => {
                const isSelected = selectedJobDetail?.id === job.id;
                const isLime = jIdx % 2 === 1;
                return (
                  <motion.div
                    key={job.id}
                    whileHover={{ y: -3 }}
                    onClick={() => setSelectedJobDetail(job)}
                    className={`rounded-2xl sm:rounded-[28px] cursor-pointer transition-all duration-200 border overflow-hidden ${
                      isSelected
                        ? 'bg-[#141418] border-white/40 shadow-2xl ring-1 ring-white/20'
                        : 'bg-[#0a0a0c] border-white/10 hover:border-white/25 hover:bg-[#111114]'
                    }`}
                  >
                    {/* Image 2 Top Color Box Header Banner */}
                    <div className={`${
                      isLime ? 'bg-[#a3e635] text-black' : 'bg-white text-black'
                    } px-5 sm:px-6 py-2.5 flex items-center justify-between font-mono text-[10px] font-bold tracking-widest uppercase shadow-sm`}>
                      <span>{job.category}</span>
                      <span className="text-[10px] opacity-75">{job.department}</span>
                    </div>

                    <div className="p-5 sm:p-7 pt-4 space-y-4">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h3 className="font-serif-luxury text-xl sm:text-2xl text-white">{job.title}</h3>
                        </div>
                        <span className="text-[11px] font-mono text-zinc-500 whitespace-nowrap mt-1">
                          {job.postedDate}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-zinc-300">
                        <div className="flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-zinc-400" />
                          {job.location}
                        </div>
                        <div className="flex items-center gap-1.5">
                          <DollarSign className="w-3.5 h-3.5 text-zinc-400" />
                          {job.salary}
                        </div>
                      </div>

                      <p className="text-xs sm:text-sm leading-relaxed line-clamp-2 text-zinc-400 font-sans">
                        {job.description}
                      </p>

                      <div className="pt-3 border-t border-white/5 flex items-center justify-between text-xs">
                        <span className="flex items-center gap-1 text-zinc-300 font-mono hover:text-white transition-colors">
                          View Brief
                          <ChevronRight className="w-3.5 h-3.5" />
                        </span>

                        <button
                          onClick={(e) => { e.stopPropagation(); setActiveJobForApplication(job); }}
                          className="luxury-btn-primary text-xs py-2 px-4 sm:px-5 cursor-pointer shadow-md"
                        >
                          Apply Now
                        </button>
                      </div>
                    </div>
                  </motion.div>
                );
              })
            ) : (
              <div className="p-8 sm:p-12 text-center rounded-2xl sm:rounded-[28px] border border-white/10 bg-[#0a0a0c] text-sm text-zinc-500 font-sans">
                No positions matched your criteria. Try adjusting search parameters.
              </div>
            )}
          </div>

          {/* Sticky Job Detail Dossier (5 cols) */}
          {selectedJobDetail && (
            <div className="lg:col-span-5 w-full">
              <div className="static lg:sticky lg:top-28 rounded-2xl sm:rounded-[32px] border border-white/15 bg-[#0a0a0c] relative overflow-hidden shadow-2xl">
                {/* Image 2 Top Color Box Header */}
                <div className="bg-[#a3e635] text-black px-5 sm:px-8 py-3.5 flex items-center justify-between font-mono text-[11px] font-bold tracking-widest uppercase shadow-sm">
                  <span>{selectedJobDetail.category}</span>
                  <span className="text-[10px] font-semibold opacity-85">{selectedJobDetail.type}</span>
                </div>
                
                <div className="p-5 sm:p-8 space-y-6">
                  <div className="space-y-3 border-b border-white/10 pb-6">
                    <h2 className="font-serif-luxury text-2xl sm:text-3xl text-white leading-tight">
                      {selectedJobDetail.title}
                    </h2>
                    <div className="text-xs font-mono text-zinc-400">{selectedJobDetail.department}</div>
                  </div>

                {/* Metadata Pod */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 rounded-2xl bg-[#111114] border border-white/10 text-xs font-sans">
                  <div>
                    <div className="font-mono text-[10px] tracking-wider uppercase text-zinc-500 mb-1">Location</div>
                    <div className="font-medium text-white">{selectedJobDetail.location}</div>
                  </div>
                  <div>
                    <div className="font-mono text-[10px] tracking-wider uppercase text-zinc-500 mb-1">Compensation</div>
                    <div className="font-medium text-white">{selectedJobDetail.salary}</div>
                  </div>
                </div>

                {/* Role overview */}
                <div className="space-y-2">
                  <h3 className="font-mono text-[10px] tracking-widest uppercase text-zinc-400">Role Overview</h3>
                  <p className="text-xs sm:text-sm leading-relaxed text-zinc-400 font-sans">{selectedJobDetail.description}</p>
                </div>

                {/* Responsibilities */}
                <div className="space-y-2">
                  <h3 className="font-mono text-[10px] tracking-widest uppercase text-zinc-400">Key Responsibilities</h3>
                  <ul className="space-y-2 text-xs sm:text-sm text-zinc-400 font-sans">
                    {selectedJobDetail.responsibilities.map((resp, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-0.5 text-zinc-300" />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Requirements */}
                <div className="space-y-2">
                  <h3 className="font-mono text-[10px] tracking-widest uppercase text-zinc-400">Candidate Requirements</h3>
                  <ul className="space-y-2 text-xs sm:text-sm text-zinc-400 font-sans">
                    {selectedJobDetail.requirements.map((req, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-0.5 text-zinc-300" />
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Apply CTA */}
                <div className="pt-4 border-t border-white/10">
                  <button
                    onClick={() => setActiveJobForApplication(selectedJobDetail)}
                    className="luxury-btn-primary w-full py-3.5 sm:py-4 flex items-center justify-center gap-2 cursor-pointer shadow-lg text-xs"
                  >
                    <span>Submit Candidate Application</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
        </div>
      </section>

      {/* Application Modal */}
      <JobApplicationModal
        job={activeJobForApplication}
        isOpen={!!activeJobForApplication}
        onClose={() => setActiveJobForApplication(null)}
      />
    </div>
  );
}
