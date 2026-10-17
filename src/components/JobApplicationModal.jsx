import React, { useState } from 'react';
import { X, Briefcase, MapPin, DollarSign, Clock, Upload, CheckCircle2, Send } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function JobApplicationModal({ job, isOpen, onClose }) {
  const [formData, setFormData] = useState({ fullName: '', email: '', phone: '', linkedin: '', resumeName: '', coverLetter: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen || !job) return null;

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFormData({ ...formData, resumeName: e.target.files[0].name });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      try {
        confetti({ particleCount: 70, spread: 60, origin: { y: 0.6 }, colors: ['#ffffff', '#a1a1aa', '#3f3f46'] });
      } catch (err) {}
    }, 1000);
  };

  const handleClose = () => { setSubmitted(false); onClose(); };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl rounded-2xl sm:rounded-[32px] border border-white/15 bg-[#0a0a0c] shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">

        {/* Header */}
        <div className="px-4 sm:px-7 py-4 sm:py-5 border-b border-white/10 bg-[#111114] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-1 rounded-xl bg-white border border-white/20 shadow-md flex items-center justify-center">
              <img 
                src="/team/Brand Identity/Logo Family/MFSC LOGO WITHOUT BACKGROUND 2.PNG" 
                alt="MFSC Logo" 
                className="h-8 w-auto object-contain"
              />
            </div>
            <div>
              <h2 className="font-serif-luxury text-base text-white">Apply for Position</h2>
              <p className="text-xs font-mono text-zinc-400">{job.title}</p>
            </div>
          </div>

          <button
            onClick={handleClose}
            className="p-2 rounded-full border border-white/15 bg-white/5 text-zinc-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 sm:p-7 overflow-y-auto space-y-5 sm:space-y-6 flex-1 font-sans">

          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-5">

              {/* Job summary banner */}
              <div className="p-4 sm:p-5 rounded-xl sm:rounded-2xl border border-white/10 bg-[#111114] space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="luxury-pill-badge">
                    {job.category}
                  </span>
                  <span className="text-xs font-mono text-zinc-400 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    Posted {job.postedDate}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-zinc-300 pt-2">
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-zinc-400" />
                    {job.location}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <DollarSign className="w-3.5 h-3.5 text-zinc-400" />
                    {job.salary}
                  </div>
                </div>
              </div>

              {/* Form fields */}
              <div className="space-y-4">
                <h3 className="font-mono text-[10px] tracking-widest uppercase text-zinc-400">Candidate Information</h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="font-mono text-[10px] tracking-wider uppercase text-zinc-400 mb-1.5 block">Full Name *</label>
                    <input
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      placeholder="Jane Doe"
                      className="w-full rounded-xl p-3 text-xs bg-[#111114] border border-white/15 text-white placeholder-zinc-500 focus:outline-none focus:border-white/40"
                    />
                  </div>
                  <div>
                    <label className="font-mono text-[10px] tracking-wider uppercase text-zinc-400 mb-1.5 block">Email Address *</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="candidate@gmail.com"
                      className="w-full rounded-xl p-3 text-xs bg-[#111114] border border-white/15 text-white placeholder-zinc-500 focus:outline-none focus:border-white/40"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="font-mono text-[10px] tracking-wider uppercase text-zinc-400 mb-1.5 block">Phone Number *</label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+1 (251) 555-0199"
                      className="w-full rounded-xl p-3 text-xs bg-[#111114] border border-white/15 text-white placeholder-zinc-500 focus:outline-none focus:border-white/40"
                    />
                  </div>
                  <div>
                    <label className="font-mono text-[10px] tracking-wider uppercase text-zinc-400 mb-1.5 block">LinkedIn Profile URL</label>
                    <input
                      type="url"
                      value={formData.linkedin}
                      onChange={(e) => setFormData({ ...formData, linkedin: e.target.value })}
                      placeholder="https://linkedin.com/in/janedoe"
                      className="w-full rounded-xl p-3 text-xs bg-[#111114] border border-white/15 text-white placeholder-zinc-500 focus:outline-none focus:border-white/40"
                    />
                  </div>
                </div>

                {/* Resume upload */}
                <div>
                  <label className="font-mono text-[10px] tracking-wider uppercase text-zinc-400 mb-1.5 block">Attach Resume (PDF/DOCX)</label>
                  <div className={`relative rounded-2xl p-5 text-center cursor-pointer transition-colors border-2 border-dashed ${
                    formData.resumeName ? 'border-white/40 bg-white/5' : 'border-white/15 bg-[#111114] hover:border-white/30'
                  }`}>
                    <input type="file" accept=".pdf,.doc,.docx" onChange={handleFileChange} className="absolute inset-0 opacity-0 cursor-pointer" />
                    <Upload className="w-6 h-6 mx-auto mb-1 text-zinc-400" />
                    <span className="text-xs text-zinc-300">
                      {formData.resumeName ? formData.resumeName : 'Click to browse or drag & drop resume file'}
                    </span>
                  </div>
                </div>

                <div>
                  <label className="font-mono text-[10px] tracking-wider uppercase text-zinc-400 mb-1.5 block">Cover Letter / Notes for Recruiter</label>
                  <textarea
                    rows={3}
                    value={formData.coverLetter}
                    onChange={(e) => setFormData({ ...formData, coverLetter: e.target.value })}
                    placeholder="Briefly describe your relevant background and career goals..."
                    className="w-full rounded-xl p-3 text-xs bg-[#111114] border border-white/15 text-white placeholder-zinc-500 focus:outline-none focus:border-white/40 resize-y"
                  />
                </div>
              </div>

              <div className="pt-2 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={handleClose}
                  className="px-5 py-2.5 rounded-full text-xs font-mono uppercase tracking-wider border border-white/15 text-zinc-400 hover:text-white hover:bg-white/5 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="luxury-btn-primary px-7 py-2.5 flex items-center gap-2 cursor-pointer shadow-md disabled:opacity-50"
                >
                  {isSubmitting ? 'Submitting Application...' : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Submit Application</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          ) : (
            <div className="py-8 text-center space-y-4 animate-in zoom-in-95 duration-300">
              <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto border border-white/20 bg-white/10 text-white">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div>
                <h3 className="font-serif-luxury text-2xl text-white">Application Received!</h3>
                <p className="text-xs mt-2 max-w-sm mx-auto leading-relaxed text-zinc-400">
                  Thank you, <span className="text-white font-medium">{formData.fullName}</span>.
                  Our recruitment team will review your application for{' '}
                  <span className="text-white font-medium">{job.title}</span> and reach out within 24-48 hours.
                </p>
              </div>

              <div className="pt-4">
                <button
                  onClick={handleClose}
                  className="luxury-btn-primary px-8 py-2.5 cursor-pointer shadow-md"
                >
                  Done & Close
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
