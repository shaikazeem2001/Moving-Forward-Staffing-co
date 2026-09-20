import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import SmoothScroll from './components/SmoothScroll';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ConsultationModal from './components/ConsultationModal';

import Home from './pages/Home';
import About from './pages/About';
import BusinessServices from './pages/BusinessServices';
import IndividualServices from './pages/IndividualServices';
import JobBoard from './pages/JobBoard';
import ScheduleConsultation from './pages/ScheduleConsultation';
import Contact from './pages/Contact';
import SkiperFooterCTA from './components/skiper/SkiperFooterCTA';
import Skiper39 from './components/skiper/Skiper39CrowdCanvas';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [isConsultationModalOpen, setIsConsultationModalOpen] = useState(false);

  const openConsultationModal = () => {
    setActiveTab('contact');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const closeConsultationModal = () => {
    setIsConsultationModalOpen(false);
  };

  return (
    <SmoothScroll>
      <div className="min-h-screen bg-white dark:bg-[#070b14] text-slate-900 dark:text-white flex flex-col font-sans selection:bg-emerald-600 selection:text-white transition-colors duration-300">
      
      {/* Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        openConsultationModal={openConsultationModal}
      />

      {/* Main Page Area with AnimatePresence Transitions */}
      <main className="flex-1">
        <AnimatePresence mode="wait">
          {activeTab === 'home' && (
            <Home
              key="home"
              setActiveTab={setActiveTab}
              openConsultationModal={openConsultationModal}
            />
          )}

          {activeTab === 'about' && (
            <About
              key="about"
              setActiveTab={setActiveTab}
              openConsultationModal={openConsultationModal}
            />
          )}

          {activeTab === 'business-services' && (
            <BusinessServices
              key="business-services"
              setActiveTab={setActiveTab}
              openConsultationModal={openConsultationModal}
            />
          )}

          {activeTab === 'individual-services' && (
            <IndividualServices
              key="individual-services"
              setActiveTab={setActiveTab}
              openConsultationModal={openConsultationModal}
            />
          )}

          {activeTab === 'job-board' && (
            <JobBoard key="job-board" />
          )}

          {activeTab === 'schedule' && (
            <ScheduleConsultation key="schedule" />
          )}

          {activeTab === 'contact' && (
            <Contact
              key="contact"
              openConsultationModal={openConsultationModal}
            />
          )}
        </AnimatePresence>
      </main>

      {/* Skiper UI Footer CTA Marquee Asset */}
      <SkiperFooterCTA
        openConsultationModal={openConsultationModal}
        setActiveTab={setActiveTab}
      />

      {/* Skiper39 Crowd Canvas Animation */}
      <Skiper39 />

      {/* Footer */}
      <Footer
        setActiveTab={setActiveTab}
        openConsultationModal={openConsultationModal}
      />

      {/* Global Consultation Booking & Payment Gate Modal */}
      <ConsultationModal
        isOpen={isConsultationModalOpen}
        onClose={closeConsultationModal}
      />

    </div>
    </SmoothScroll>
  );
}
