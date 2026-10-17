import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ConsultationModal from './components/ConsultationModal';
import AuthModal from './components/AuthModal';
import PaymentModal from './components/PaymentModal';
import NotificationCenterModal from './components/NotificationCenterModal';
import NotificationToast from './components/NotificationToast';

import Home from './pages/Home';
import About from './pages/About';
import BusinessServices from './pages/BusinessServices';
import IndividualServices from './pages/IndividualServices';
import ResourcesEvents from './pages/ResourcesEvents';
import BusinessAssessmentPage from './pages/BusinessAssessmentPage';
import JobBoard from './pages/JobBoard';
import ScheduleConsultation from './pages/ScheduleConsultation';
import Contact from './pages/Contact';
import AuthPage from './pages/AuthPage';
import PaymentPortalPage from './pages/PaymentPortalPage';
import SkiperFooterCTA from './components/skiper/SkiperFooterCTA';
import Skiper39 from './components/skiper/Skiper39CrowdCanvas';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [isConsultationModalOpen, setIsConsultationModalOpen] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('mfsc_theme');
    if (stored === 'light') {
      document.documentElement.classList.remove('dark');
    } else {
      document.documentElement.classList.add('dark');
    }

    // Handle hash change if user navigates via anchor links
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '').toLowerCase();
      if (['login', 'signin', 'signup', 'auth'].includes(hash)) {
        setActiveTab('login');
      } else if (['payment', 'checkout'].includes(hash)) {
        setActiveTab('payment');
      } else if ([
        'home', 
        'about', 
        'business-services', 
        'individual-services', 
        'resources-events', 
        'assessment', 
        'job-board', 
        'schedule', 
        'contact'
      ].includes(hash)) {
        setActiveTab(hash);
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    handleHashChange();

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const openConsultationModal = () => {
    setIsConsultationModalOpen(true);
  };

  const closeConsultationModal = () => {
    setIsConsultationModalOpen(false);
  };

  const isStandalonePage = ['login', 'signin', 'signup', 'auth', 'payment', 'checkout'].includes(activeTab);

  return (
    <AuthProvider>
      <div className="min-h-screen bg-black dark:bg-black text-white flex flex-col font-sans selection:bg-emerald-600 selection:text-white transition-colors duration-300 font-chairo">
        
        {/* Navbar with Auth & Notification Center triggers */}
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

            {activeTab === 'resources-events' && (
              <ResourcesEvents
                key="resources-events"
                setActiveTab={setActiveTab}
                openConsultationModal={openConsultationModal}
              />
            )}

            {activeTab === 'assessment' && (
              <BusinessAssessmentPage
                key="assessment"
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

            {/* Standalone Login / Sign In Page */}
            {['login', 'signin', 'signup', 'auth'].includes(activeTab) && (
              <AuthPage
                key="auth-page"
                setActiveTab={setActiveTab}
              />
            )}

            {/* Standalone Payment Portal Page */}
            {['payment', 'checkout'].includes(activeTab) && (
              <PaymentPortalPage
                key="payment-page"
                setActiveTab={setActiveTab}
              />
            )}
          </AnimatePresence>
        </main>

        {/* Hide bulky footer assets only on dedicated standalone checkout/login pages */}
        {!isStandalonePage && (
          <>
            {/* Skiper UI Footer CTA Marquee Asset */}
            <SkiperFooterCTA
              openConsultationModal={openConsultationModal}
              setActiveTab={setActiveTab}
            />

            {/* Skiper39 Crowd Canvas Animation */}
            <Skiper39 />
          </>
        )}

        {/* Footer */}
        <Footer
          setActiveTab={setActiveTab}
          openConsultationModal={openConsultationModal}
        />

        {/* Global Modals & Notifications Layer */}
        <ConsultationModal
          isOpen={isConsultationModalOpen}
          onClose={closeConsultationModal}
        />

        {/* Firebase Authentication Modal (Image 1 layout with MFSC Logo) */}
        <AuthModal />

        {/* Secure Service Payment Gateway Modal */}
        <PaymentModal />

        {/* Communication Hub & Email Notifications Viewer */}
        <NotificationCenterModal />

        {/* Real-time Toast Alerts for Dispatched Emails */}
        <NotificationToast />

      </div>
    </AuthProvider>
  );
}
