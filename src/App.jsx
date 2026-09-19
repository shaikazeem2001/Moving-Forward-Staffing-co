import React, { useState } from 'react';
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

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [isConsultationModalOpen, setIsConsultationModalOpen] = useState(false);

  const openConsultationModal = () => {
    setIsConsultationModalOpen(true);
  };

  const closeConsultationModal = () => {
    setIsConsultationModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans selection:bg-emerald-600 selection:text-white">
      
      {/* Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        openConsultationModal={openConsultationModal}
      />

      {/* Main Page Area */}
      <main className="flex-1">
        {activeTab === 'home' && (
          <Home
            setActiveTab={setActiveTab}
            openConsultationModal={openConsultationModal}
          />
        )}

        {activeTab === 'about' && (
          <About
            setActiveTab={setActiveTab}
            openConsultationModal={openConsultationModal}
          />
        )}

        {activeTab === 'business-services' && (
          <BusinessServices
            openConsultationModal={openConsultationModal}
          />
        )}

        {activeTab === 'individual-services' && (
          <IndividualServices
            setActiveTab={setActiveTab}
            openConsultationModal={openConsultationModal}
          />
        )}

        {activeTab === 'job-board' && (
          <JobBoard />
        )}

        {activeTab === 'schedule' && (
          <ScheduleConsultation />
        )}

        {activeTab === 'contact' && (
          <Contact
            openConsultationModal={openConsultationModal}
          />
        )}
      </main>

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
  );
}
