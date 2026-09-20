import React, { useState } from 'react';
import { Phone, Mail, MapPin, Send, MessageSquare, Building2, ExternalLink, UserCheck, Briefcase, Calendar as CalendarIcon, ArrowRight, CheckCircle2 } from 'lucide-react';
import { FacebookIcon, InstagramIcon, LinkedinIcon } from '../components/SocialIcons';
import { COMPANY_INFO } from '../data/companyData';
import AppleCalendar from '../components/AppleCalendar';

export default function Contact({ openConsultationModal }) {
  const [selectedDate, setSelectedDate] = useState('2026-09-23');
  const [selectedTime, setSelectedTime] = useState('10:30 AM');

  return (
    <div className="space-y-16 pb-20 text-black">
      
      {/* Header */}
      <section className="relative pt-32 sm:pt-40 lg:pt-44 pb-8 text-center overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 relative z-10 space-y-4">
          <span className="green-pill green-pill-emerald text-[11px]">
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Connect With Moving Forward Staffing Company</span>
          </span>

          <h1 className="text-3xl sm:text-5xl font-black text-black tracking-tight">
            We Are Ready To Move Your <br />
            <span className="text-gradient-green">Organization Forward</span>
          </h1>

          <p className="text-black text-sm sm:text-base leading-relaxed max-w-2xl mx-auto font-semibold">
            Schedule a strategy call using our interactive calendar below, select an engagement pathway, or submit your details.
          </p>
        </div>
      </section>

      {/* APPLE CALENDAR STRATEGY CALL SCHEDULER ON CONTACT PAGE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-10 rounded-[32px] bg-white border border-emerald-200 shadow-xl space-y-8">
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-6">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 border border-emerald-300 text-emerald-800 flex items-center justify-center font-bold">
                <CalendarIcon className="w-6 h-6 text-emerald-700" />
              </div>
              <div>
                <span className="text-[11px] font-black text-emerald-700 uppercase tracking-widest">Interactive Calendar</span>
                <h2 className="text-2xl sm:text-3xl font-black text-black">Schedule Strategy Call</h2>
              </div>
            </div>

            <button
              onClick={openConsultationModal}
              className="px-6 py-3.5 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white font-black text-xs shadow-lg flex items-center gap-2 self-start md:self-auto transition-all duration-200 hover:scale-105"
            >
              <span className="text-white">Reserve Selected Date ({selectedDate})</span>
              <ArrowRight className="w-4 h-4 text-white" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7">
              <AppleCalendar
                selectedDate={selectedDate}
                onSelectDate={setSelectedDate}
                selectedTime={selectedTime}
                onSelectTime={setSelectedTime}
              />
            </div>

            <div className="lg:col-span-5 space-y-6 bg-emerald-50/60 p-6 rounded-3xl border border-emerald-200">
              <div className="space-y-2">
                <span className="green-pill green-pill-emerald text-[10px]">Reservation Summary</span>
                <h3 className="text-xl font-black text-black">Confirm Your Time Slot</h3>
                <p className="text-xs text-black font-semibold">
                  You have selected <span className="font-black text-emerald-800">{selectedDate}</span> at <span className="font-black text-emerald-800">{selectedTime}</span> for your strategy consultation with Travis & Ebonee.
                </p>
              </div>

              <div className="p-4 bg-white rounded-2xl border border-emerald-200 space-y-2 text-xs font-bold text-black shadow-sm">
                <div className="flex items-center gap-2 text-emerald-800">
                  <CalendarIcon className="w-4 h-4 text-emerald-700" />
                  <span>Complimentary 1-on-1 Strategy Sync</span>
                </div>
                <p className="text-black font-medium">
                  We will discuss your facility's healthcare staffing or job site construction trade requirements.
                </p>
              </div>

              <button
                onClick={openConsultationModal}
                className="w-full py-4 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white font-black text-xs shadow-xl flex items-center justify-center gap-2 transition-all duration-200 hover:scale-105"
              >
                <span className="text-white">Complete Call Reservation</span>
                <ArrowRight className="w-4 h-4 text-white" />
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* 3 DISTINCT ENGAGEMENT CARDS (PICTURE 1 DESIGN STYLE) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 rounded-[36px] bg-[#123324] text-white shadow-2xl space-y-8 border border-emerald-900/40">
          
          <div className="text-center space-y-2 max-w-2xl mx-auto">
            <span className="px-4 py-1.5 rounded-full bg-emerald-900/90 text-emerald-200 font-extrabold text-xs uppercase tracking-wider border border-emerald-600/50 inline-block">
              Engagement Pathways
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-white">How Can We Help You Move Forward?</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Card 1: Employer Inquiry (Gradient Card with Hover Enlarge Animation) */}
            <div className="p-7 rounded-3xl bg-gradient-to-br from-white via-emerald-50/70 to-emerald-100/60 dark:from-slate-900 dark:via-slate-800 dark:to-emerald-950 text-slate-900 dark:text-white border border-emerald-200/80 dark:border-emerald-800/60 flex flex-col justify-between space-y-6 shadow-xl hover:scale-105 hover:shadow-2xl hover:border-emerald-400 transition-all duration-300 transform cursor-pointer">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-emerald-100 dark:bg-emerald-950 border border-emerald-300 dark:border-emerald-700 text-emerald-800 dark:text-emerald-300 flex items-center justify-center font-bold">
                  <Building2 className="w-6 h-6 text-emerald-700 dark:text-emerald-400" />
                </div>
                <h3 className="text-xl font-black text-slate-900 dark:text-white">For Employers & Facilities</h3>
                <p className="text-xs text-slate-600 dark:text-slate-200 leading-relaxed font-semibold">
                  Looking for skilled healthcare professionals or OSHA-certified construction workers? Fill out your inquiry form, and we'll tailor a staffing solution that fits your facility's needs.
                </p>
              </div>

              <div className="pt-2">
                <a
                  href={COMPANY_INFO.inquiryUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-3.5 rounded-full bg-[#123324] hover:bg-emerald-900 text-white font-black text-xs shadow-md flex items-center justify-center gap-2 transition-all duration-200 hover:scale-105"
                >
                  <span className="text-white">INQUIRE NOW</span>
                  <ExternalLink className="w-3.5 h-3.5 text-white" />
                </a>
              </div>
            </div>

            {/* Card 2: Job Applicant (Gradient Card with Hover Enlarge Animation) */}
            <div className="p-7 rounded-3xl bg-gradient-to-br from-white via-emerald-50/70 to-emerald-100/60 dark:from-slate-900 dark:via-slate-800 dark:to-emerald-950 text-slate-900 dark:text-white border border-emerald-200/80 dark:border-emerald-800/60 flex flex-col justify-between space-y-6 shadow-xl hover:scale-105 hover:shadow-2xl hover:border-emerald-400 transition-all duration-300 transform cursor-pointer">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-emerald-100 dark:bg-emerald-950 border border-emerald-300 dark:border-emerald-700 text-emerald-800 dark:text-emerald-300 flex items-center justify-center font-bold">
                  <UserCheck className="w-6 h-6 text-emerald-700 dark:text-emerald-400" />
                </div>
                <h3 className="text-xl font-black text-slate-900 dark:text-white">For Job Seekers & Candidates</h3>
                <p className="text-xs text-slate-600 dark:text-slate-200 leading-relaxed font-semibold">
                  Ready for the next step in your healthcare or construction career? Join our workforce ecosystem! Submit your application today to connect with top job opportunities.
                </p>
              </div>

              <div className="pt-2">
                <a
                  href={COMPANY_INFO.zohoRecruitUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-3.5 rounded-full bg-[#123324] hover:bg-emerald-900 text-white font-black text-xs shadow-md flex items-center justify-center gap-2 transition-all duration-200 hover:scale-105"
                >
                  <span className="text-white">APPLY VIA ZOHO RECRUIT</span>
                  <ExternalLink className="w-3.5 h-3.5 text-white" />
                </a>
              </div>
            </div>

            {/* Card 3: Ecosystem Registration (Gradient Card with Hover Enlarge Animation) */}
            <div className="p-7 rounded-3xl bg-gradient-to-br from-white via-emerald-50/70 to-emerald-100/60 dark:from-slate-900 dark:via-slate-800 dark:to-emerald-950 text-slate-900 dark:text-white border border-emerald-200/80 dark:border-emerald-800/60 flex flex-col justify-between space-y-6 shadow-xl hover:scale-105 hover:shadow-2xl hover:border-emerald-400 transition-all duration-300 transform cursor-pointer">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-emerald-100 dark:bg-emerald-950 border border-emerald-300 dark:border-emerald-700 text-emerald-800 dark:text-emerald-300 flex items-center justify-center font-bold">
                  <CheckCircle2 className="w-6 h-6 text-emerald-700 dark:text-emerald-400" />
                </div>
                <h3 className="text-xl font-black text-slate-900 dark:text-white">Join the MFSC Ecosystem</h3>
                <p className="text-xs text-slate-600 dark:text-slate-200 leading-relaxed font-semibold">
                  Ready to join the MFSC Workforce Ecosystem? Submit the registration form that aligns with how you'll engage in the ecosystem.
                </p>
              </div>

              <div className="pt-2">
                <a
                  href={COMPANY_INFO.registrationUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-3.5 rounded-full bg-[#123324] hover:bg-emerald-900 text-white font-black text-xs shadow-md flex items-center justify-center gap-2 transition-all duration-200 hover:scale-105"
                >
                  <span className="text-white">SIGN UP FOR ECOSYSTEM</span>
                  <ExternalLink className="w-3.5 h-3.5 text-white" />
                </a>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Main Grid: Direct Contact Details + Clean 3rd Party Form Container */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Column: Mockup Picture Card + Direct Info Cards */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Mockup Picture Showcase Card */}
            <div className="rounded-[32px] overflow-hidden border-4 border-white dark:border-slate-800 shadow-2xl relative group bg-[#123324]">
              <img
                src="/extra-images/Gemini_Generated_Image_v4hddev4hddev4hd.jpeg"
                alt="Moving Forward Staffing Co. Executive Headquarters Mockup"
                className="w-full h-[240px] sm:h-[280px] object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#123324] via-[#123324]/30 to-transparent flex flex-col justify-end p-6 text-white pointer-events-none">
                <span className="px-3 py-1 rounded-full bg-emerald-600 text-[10px] font-black uppercase text-white inline-block mb-1.5 shadow-md w-fit">
                  Executive Operations
                </span>
                <div className="text-xl font-black text-white tracking-tight">Mobile, AL Headquarters Desk</div>
                <div className="text-xs text-emerald-200 font-semibold mt-0.5">Dedicated Client Services & Rapid Workforce Support</div>
              </div>
            </div>

            <div className="p-8 sm:p-10 rounded-[32px] bg-[#123324] text-white space-y-6 shadow-2xl border border-emerald-900/40">
              <h2 className="text-2xl font-black text-white">Headquarters Contact Info</h2>
              
              <div className="space-y-4 text-xs font-semibold">
                
                {/* Gradient Info Box 1 */}
                <div className="flex items-start gap-4 p-5 rounded-2xl bg-gradient-to-br from-white via-emerald-50/50 to-emerald-100/40 text-slate-900 border border-emerald-100 shadow-md hover:scale-105 hover:shadow-lg transition-all duration-300 transform cursor-pointer">
                  <MapPin className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-black text-slate-900 text-sm">Office Location</div>
                    <div className="text-slate-600 mt-0.5 font-semibold">{COMPANY_INFO.fullAddress}</div>
                  </div>
                </div>

                {/* Gradient Info Box 2 */}
                <div className="flex items-start gap-4 p-5 rounded-2xl bg-gradient-to-br from-white via-emerald-50/50 to-emerald-100/40 text-slate-900 border border-emerald-100 shadow-md hover:scale-105 hover:shadow-lg transition-all duration-300 transform cursor-pointer">
                  <Phone className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-black text-slate-900 text-sm">Phone Numbers</div>
                    <a href={`tel:${COMPANY_INFO.phone}`} className="text-emerald-800 font-black block hover:underline mt-0.5 text-sm">
                      {COMPANY_INFO.phone} (Primary)
                    </a>
                    <a href={`tel:${COMPANY_INFO.altPhone}`} className="text-slate-600 block hover:underline font-semibold mt-0.5">
                      {COMPANY_INFO.altPhone} (Office Line)
                    </a>
                  </div>
                </div>

                {/* Gradient Info Box 3 */}
                <div className="flex items-start gap-4 p-5 rounded-2xl bg-gradient-to-br from-white via-emerald-50/50 to-emerald-100/40 text-slate-900 border border-emerald-100 shadow-md hover:scale-105 hover:shadow-lg transition-all duration-300 transform cursor-pointer">
                  <Mail className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-black text-slate-900 text-sm">Email Communications</div>
                    <a href={`mailto:${COMPANY_INFO.email}`} className="text-emerald-800 font-black block hover:underline mt-0.5 text-sm">
                      {COMPANY_INFO.email}
                    </a>
                  </div>
                </div>

              </div>

              {/* Social Connections */}
              <div className="pt-4 border-t border-emerald-800/60">
                <div className="text-xs font-bold text-emerald-200 mb-3 uppercase tracking-wider">Connect On Social Media</div>
                <div className="flex items-center gap-3">
                  <a
                    href={COMPANY_INFO.socials.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 py-3 rounded-full bg-white text-slate-900 hover:bg-slate-100 text-xs font-black flex items-center justify-center gap-2 transition-all shadow-md"
                  >
                    <LinkedinIcon className="w-4 h-4 text-blue-600" />
                    <span>LinkedIn</span>
                  </a>
                  <a
                    href={COMPANY_INFO.socials.facebook}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 py-3 rounded-full bg-white text-slate-900 hover:bg-slate-100 text-xs font-black flex items-center justify-center gap-2 transition-all shadow-md"
                  >
                    <FacebookIcon className="w-4 h-4 text-blue-600" />
                    <span>Facebook</span>
                  </a>
                  <a
                    href={COMPANY_INFO.socials.instagram}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 py-3 rounded-full bg-white text-slate-900 hover:bg-slate-100 text-xs font-black flex items-center justify-center gap-2 transition-all shadow-md"
                  >
                    <InstagramIcon className="w-4 h-4 text-pink-600" />
                    <span>Instagram</span>
                  </a>
                </div>
              </div>

            </div>

          </div>

          {/* Right Column: Seamless 3rd Party Form Container */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-[32px] bg-white border border-slate-200/90 shadow-xl space-y-4 overflow-hidden">
              <div className="border-b border-slate-100 pb-3">
                <h2 className="text-xl font-black text-black">Direct Inquiry Form</h2>
                <p className="text-xs text-black font-semibold">Moving Forward Staffing Co. Client Desk</p>
              </div>

              {/* Seamless Form Container - Eliminates double borders */}
              <div className="w-full min-h-[560px] bg-white rounded-2xl overflow-hidden border-0 outline-none">
                <iframe
                  src="https://link.poisemediaco.com/widget/form/PLzwUSHIOmJwRx6EnZJ4"
                  style={{ width: '100%', height: '580px', border: 'none', outline: 'none', background: 'transparent' }}
                  id="inline-PLzwUSHIOmJwRx6EnZJ4"
                  data-layout="{'id':'INLINE'}"
                  data-trigger-type="alwaysShow"
                  data-trigger-value=""
                  data-activation-type="alwaysActivated"
                  data-activation-value=""
                  data-deactivation-type="neverDeactivate"
                  data-deactivation-value=""
                  data-form-name="Contact Us"
                  data-height="561"
                  data-layout-iframe-id="inline-PLzwUSHIOmJwRx6EnZJ4"
                  data-form-id="PLzwUSHIOmJwRx6EnZJ4"
                  data-cookie-consent="true"
                  data-cookie-consent-provider="auto"
                  title="Contact Us"
                />
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Google Maps Office Location Embed */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 rounded-3xl green-card border border-emerald-200 space-y-4 text-center">
          <div className="flex items-center justify-center gap-2 text-xs font-black text-emerald-800 uppercase tracking-widest">
            <Building2 className="w-4 h-4 text-emerald-700" />
            <span>Visit Our Headquarters in Mobile, AL</span>
          </div>
          <p className="text-sm font-black text-black">
            358 Saint Louis St, Mobile, AL 36602
          </p>
          <div className="h-52 rounded-2xl bg-emerald-50/60 border border-emerald-200 relative flex items-center justify-center text-xs text-black overflow-hidden shadow-inner">
            <div className="text-center space-y-2 z-10 px-4">
              <MapPin className="w-8 h-8 text-emerald-700 mx-auto animate-bounce" />
              <div className="font-black text-black text-sm">Moving Forward Staffing Company Headquarters</div>
              <div className="text-xs text-black font-semibold">358 Saint Louis St, Mobile AL 36602</div>
              <a
                href="https://maps.google.com/?q=358+Saint+Louis+St+Mobile+AL+36602"
                target="_blank"
                rel="noreferrer"
                className="inline-block mt-2 px-5 py-2.5 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white font-black text-xs transition-colors shadow-md"
              >
                Open in Google Maps
              </a>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
