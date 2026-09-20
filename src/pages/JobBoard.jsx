import React, { useState } from 'react';
import { Search, MapPin, DollarSign, Briefcase, Clock, Filter, ArrowRight, CheckCircle2, ChevronRight } from 'lucide-react';
import { SAMPLE_JOBS } from '../data/companyData';
import JobApplicationModal from '../components/JobApplicationModal';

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
    <div className="space-y-12 pb-20 text-black">
      
      {/* Header */}
      <section className="relative pt-32 sm:pt-40 lg:pt-44 pb-10 text-center overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 relative z-10 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-100 border border-emerald-300 text-xs font-black text-emerald-900 shadow-sm">
            <Briefcase className="w-4 h-4 text-emerald-700" />
            <span>Moving Forward Staffing Careers</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-black tracking-tight">
            Explore Open Positions & <br />
            <span className="text-gradient-green">Talent Opportunities</span>
          </h1>

          <p className="text-black text-sm sm:text-base leading-relaxed max-w-2xl mx-auto font-semibold">
            Find your next healthcare or construction job placement with our partner organization listings in Mobile, AL and along the Gulf Coast.
          </p>
        </div>
      </section>

      {/* Search & Filter Bar */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="p-4 rounded-2xl green-card border border-emerald-200 flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Search Input */}
          <div className="relative w-full md:w-96">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by job title, skill, or location..."
              className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-xs font-bold text-black placeholder-slate-400 focus:outline-none focus:border-emerald-600"
            />
          </div>

          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-1 md:pb-0">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-black whitespace-nowrap transition-colors ${
                  selectedCategory === cat
                    ? 'bg-emerald-700 text-white shadow-md'
                    : 'bg-slate-100 text-black hover:bg-slate-200 border border-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

        </div>
      </section>

      {/* Main Job Board Layout (Left: Job Cards, Right: Active Job Detail) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Job Cards List */}
          <div className="lg:col-span-6 space-y-4">
            <div className="text-xs text-black font-black flex items-center justify-between px-1">
              <span>Showing {filteredJobs.length} Available Positions</span>
              <span>Updated Regularly</span>
            </div>

            {filteredJobs.length > 0 ? (
              filteredJobs.map((job) => {
                const isSelected = selectedJobDetail?.id === job.id;
                return (
                  <div
                    key={job.id}
                    onClick={() => setSelectedJobDetail(job)}
                    className={`p-6 rounded-3xl cursor-pointer transition-all duration-200 border space-y-3 ${
                      isSelected
                        ? 'bg-emerald-50/90 border-emerald-500 shadow-lg ring-2 ring-emerald-500/20'
                        : 'bg-white border-slate-200 hover:border-emerald-300 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="text-[10px] font-black text-emerald-800 bg-emerald-100 border border-emerald-300 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                          {job.category}
                        </span>
                        <h3 className="text-lg font-black text-black mt-1.5">{job.title}</h3>
                        <p className="text-xs text-black font-semibold">{job.department}</p>
                      </div>

                      <span className="text-[11px] text-black font-bold whitespace-nowrap">
                        {job.postedDate}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 text-xs text-black font-bold pt-1">
                      <div className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-emerald-700" />
                        <span>{job.location}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <DollarSign className="w-3.5 h-3.5 text-emerald-700" />
                        <span>{job.salary}</span>
                      </div>
                    </div>

                    <p className="text-xs text-black font-medium line-clamp-2 leading-relaxed">
                      {job.description}
                    </p>

                    <div className="pt-2 flex items-center justify-between text-xs">
                      <span className="text-emerald-800 font-black flex items-center gap-1">
                        <span>View Position Brief</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </span>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveJobForApplication(job);
                        }}
                        className="px-4 py-2 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white font-black shadow-md"
                      >
                        Apply Now
                      </button>
                    </div>

                  </div>
                );
              })
            ) : (
              <div className="p-8 text-center bg-white rounded-3xl border border-slate-200 text-black text-sm font-bold">
                No positions matched your criteria. Try adjusting search parameters.
              </div>
            )}
          </div>

          {/* Right Column: Detailed View Pane */}
          {selectedJobDetail && (
            <div className="lg:col-span-6">
              <div className="sticky top-28 p-6 sm:p-8 rounded-3xl green-card border border-emerald-200 space-y-6">
                
                <div className="space-y-2 border-b border-slate-100 pb-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black text-emerald-800 bg-emerald-100 border border-emerald-300 px-3 py-1 rounded-full">
                      {selectedJobDetail.category}
                    </span>
                    <span className="text-xs text-black font-bold">{selectedJobDetail.type}</span>
                  </div>

                  <h2 className="text-2xl font-black text-black">{selectedJobDetail.title}</h2>
                  <div className="text-xs text-emerald-700 font-extrabold">{selectedJobDetail.department}</div>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs bg-slate-50 p-4 rounded-2xl border border-slate-200">
                  <div>
                    <div className="text-black font-bold">Location</div>
                    <div className="font-black text-black mt-0.5">{selectedJobDetail.location}</div>
                  </div>
                  <div>
                    <div className="text-black font-bold">Compensation</div>
                    <div className="font-black text-emerald-800 mt-0.5">{selectedJobDetail.salary}</div>
                  </div>
                </div>

                <div className="space-y-3">
                  <h3 className="text-xs font-black text-black uppercase tracking-wider">Role Overview</h3>
                  <p className="text-xs text-black font-semibold leading-relaxed">
                    {selectedJobDetail.description}
                  </p>
                </div>

                <div className="space-y-3">
                  <h3 className="text-xs font-black text-black uppercase tracking-wider">Key Responsibilities</h3>
                  <ul className="space-y-2 text-xs text-black font-semibold">
                    {selectedJobDetail.responsibilities.map((resp, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-3">
                  <h3 className="text-xs font-black text-black uppercase tracking-wider">Candidate Requirements</h3>
                  <ul className="space-y-2 text-xs text-black font-semibold">
                    {selectedJobDetail.requirements.map((req, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" />
                        <span>{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-slate-100">
                  <button
                    onClick={() => setActiveJobForApplication(selectedJobDetail)}
                    className="w-full py-4 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white font-black text-xs shadow-xl flex items-center justify-center gap-2"
                  >
                    <span>Submit Candidate Application</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

              </div>
            </div>
          )}

        </div>
      </section>

      {/* Candidate Application Modal */}
      <JobApplicationModal
        job={activeJobForApplication}
        isOpen={!!activeJobForApplication}
        onClose={() => setActiveJobForApplication(null)}
      />

    </div>
  );
}
