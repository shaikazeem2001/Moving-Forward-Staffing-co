import React from 'react';
import { Target, Compass, Award, ShieldCheck, Users, MapPin, Phone, Mail, ArrowRight, CheckCircle2, Sparkles, Building2, ExternalLink, Briefcase } from 'lucide-react';
import { COMPANY_INFO, TEAM_MEMBERS } from '../data/companyData';

export default function About({ openConsultationModal, setActiveTab }) {
  return (
    <div className="space-y-20 pb-20 text-black">
      
      {/* Page Header */}
      <section className="relative pt-12 pb-14 text-center overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 relative z-10 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-100 border border-emerald-300 text-xs font-black text-emerald-900 shadow-sm">
            <Building2 className="w-4 h-4 text-emerald-700" />
            <span>About Moving Forward Staffing Company</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-black tracking-tight">
            Connecting People, Talent & <br />
            <span className="text-gradient-green">Workforce Opportunity</span>
          </h1>

          <p className="text-black text-sm sm:text-base leading-relaxed max-w-2xl mx-auto font-semibold">
            Established in 2025, Moving Forward Staffing Company aims to be a leader in providing highly trained professionals to job sites and facilities along the Gulf Coast.
          </p>
        </div>
      </section>

      {/* Mission & Vision Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Mission */}
          <div className="p-8 rounded-3xl green-card border border-emerald-200 space-y-4 relative overflow-hidden">
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 border border-emerald-300 text-emerald-800 flex items-center justify-center">
              <Target className="w-6 h-6 text-emerald-700" />
            </div>
            <h2 className="text-2xl font-black text-black tracking-tight">Our Mission</h2>
            <p className="text-black text-sm sm:text-base leading-relaxed font-bold italic">
              "{COMPANY_INFO.mission}"
            </p>
          </div>

          {/* Vision */}
          <div className="p-8 rounded-3xl green-card border border-emerald-200 space-y-4 relative overflow-hidden">
            <div className="w-12 h-12 rounded-2xl bg-teal-100 border border-teal-300 text-teal-800 flex items-center justify-center">
              <Compass className="w-6 h-6 text-teal-700" />
            </div>
            <h2 className="text-2xl font-black text-black tracking-tight">Our Vision</h2>
            <p className="text-black text-sm leading-relaxed font-semibold">
              "{COMPANY_INFO.vision}"
            </p>
          </div>

        </div>
      </section>

      {/* Meet The Team Section - Render Extracted Photos */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <span className="green-pill green-pill-emerald text-[11px]">
            <Users className="w-3.5 h-3.5" />
            <span>Executive Leadership & Team</span>
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-black tracking-tight">
            Meet The Team Driving <span className="text-gradient-green">Workforce Excellence</span>
          </h2>
          <p className="text-black text-xs sm:text-sm font-semibold">
            Our dedicated team brings expertise across healthcare staffing, construction trades, operations, logistics, and candidate development.
          </p>
        </div>

        {/* Team Grid with Real Extracted Images */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TEAM_MEMBERS.map((member, idx) => (
            <div key={idx} className="p-6 rounded-3xl green-card border border-emerald-200 space-y-4 flex flex-col justify-between group overflow-hidden">
              <div className="space-y-4">
                
                {/* Member Photo */}
                <div className="relative w-full h-64 rounded-2xl overflow-hidden bg-slate-100 border border-slate-200">
                  {member.image ? (
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <div className={`w-full h-full bg-gradient-to-br ${member.color} text-white font-black text-3xl flex items-center justify-center`}>
                      {member.initials}
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-90"></div>
                  
                  <div className="absolute bottom-3 left-4 right-4">
                    <h3 className="text-lg font-black text-white">{member.name}</h3>
                    <p className="text-xs font-bold text-emerald-300">{member.role}</p>
                  </div>
                </div>

                <p className="text-xs text-black leading-relaxed font-semibold">
                  {member.bio}
                </p>

              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-black font-bold">
                <span>Moving Forward Staffing Co.</span>
                <span className="text-emerald-700 font-extrabold">Mobile, AL</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Ecosystem & Job Portal Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 rounded-3xl green-card border border-emerald-200 space-y-6 text-center">
          <span className="green-pill green-pill-emerald text-[11px]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Join Our Workforce Ecosystem</span>
          </span>

          <h2 className="text-2xl sm:text-3xl font-black text-black">
            Build a Sustainable Career Through Meaningful Placements
          </h2>

          <p className="text-xs sm:text-sm text-black max-w-xl mx-auto leading-relaxed font-semibold">
            Access our integrated candidate ecosystem and explore opportunities through our official Zoho Recruit career application portal.
          </p>

          <div className="pt-2 flex flex-wrap justify-center gap-4">
            <a
              href={COMPANY_INFO.zohoRecruitUrl}
              target="_blank"
              rel="noreferrer"
              className="px-8 py-4 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-black flex items-center gap-2 shadow-lg"
            >
              <Briefcase className="w-4 h-4" />
              <span>Apply For A Job Today (Zoho Recruit Portal)</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <button
              onClick={openConsultationModal}
              className="px-7 py-4 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-black shadow-md hover:scale-105 transition-all"
            >
              <span className="text-white">Schedule Strategy Call</span>
            </button>
          </div>
        </div>
      </section>

      {/* REAL Values Breakdown */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-2">
          <span className="green-pill green-pill-emerald text-[11px]">Guiding Principles</span>
          <h2 className="text-3xl font-black text-black tracking-tight">The R.E.A.L. Standard</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {COMPANY_INFO.values.map((v, idx) => (
            <div key={idx} className="p-6 rounded-3xl green-card border border-emerald-200 space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-emerald-700 to-teal-800 text-white font-black flex items-center justify-center text-lg shadow-md">
                  {v.title[0]}
                </div>
                <div>
                  <h3 className="text-lg font-black text-black">{v.title}</h3>
                  <span className="text-xs text-emerald-700 font-bold">Core Value Pillar #{idx + 1}</span>
                </div>
              </div>
              <p className="text-xs text-black leading-relaxed font-semibold pl-1">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
