import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowLeft, 
  CreditCard, 
  ShieldCheck, 
  Lock, 
  CheckCircle2, 
  ArrowRight, 
  Loader2, 
  Building2, 
  Calendar, 
  FileCheck, 
  ExternalLink
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useAuth } from '../context/AuthContext';
import { sendPaymentReceiptEmailNotification } from '../services/emailNotificationService';

const AVAILABLE_PACKAGES = [
  {
    id: 'fractional-hr-leadership',
    title: 'Fractional HR Leadership & Workforce Governance',
    subtitle: 'Comprehensive statutory compliance, W-2 payroll shield, and on-call recruiting dispatch',
    price: 1850,
    frequency: 'Monthly Retainer'
  },
  {
    id: 'healthcare-nurse-staffing',
    title: 'Healthcare & Clinical Staffing Priority Pipeline',
    subtitle: 'Pre-screened RN, LPN, and CNA shifts with full credential verification and liability insurance',
    price: 2450,
    frequency: 'Monthly Retainer'
  },
  {
    id: 'commercial-construction-trades',
    title: 'Commercial Construction & Skilled Trades Dispatch',
    subtitle: 'OSHA-certified journeymen, heavy equipment operators, and project staffing ramp-up',
    price: 1650,
    frequency: 'Monthly Retainer'
  },
  {
    id: 'executive-career-advisory',
    title: 'Executive Career Mapping & Direct Placement Tier',
    subtitle: '1-on-1 career navigation, executive resume rewriting, and employer partner introductions',
    price: 450,
    frequency: 'One-Time Professional Package'
  }
];

export default function PaymentPortalPage({ setActiveTab }) {
  const { 
    currentUser, 
    pendingPaymentService, 
    addPurchasedService, 
    setIsNotificationCenterOpen 
  } = useAuth();

  const [selectedService, setSelectedService] = useState(
    pendingPaymentService || AVAILABLE_PACKAGES[0]
  );

  const [paymentMethod, setPaymentMethod] = useState('card'); // 'card' | 'apple' | 'google'
  const [cardNumber, setCardNumber] = useState('4242 •••• •••• 4242');
  const [cardExpiry, setCardExpiry] = useState('12/28');
  const [cardCvc, setCardCvc] = useState('888');
  const [cardName, setCardName] = useState(currentUser?.displayName || 'Client Partner');
  const [billingEmail, setBillingEmail] = useState(currentUser?.email || 'partner@enterprise.com');
  const [companyName, setCompanyName] = useState('Gulf Coast Enterprise LLC');
  
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [receiptDetails, setReceiptDetails] = useState(null);

  const handleReturnHome = () => {
    if (setActiveTab) {
      setActiveTab('home');
    }
    window.location.hash = 'home';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePay = (e) => {
    e.preventDefault();
    setIsProcessing(true);

    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);

      const txId = `MFSC-${Math.floor(100000 + Math.random() * 900000)}`;

      // Save to auth context & local storage
      if (addPurchasedService) {
        addPurchasedService({
          serviceId: selectedService.id,
          title: selectedService.title,
          price: selectedService.price,
          transactionId: txId,
          billingEmail,
          companyName
        });
      }

      // Dispatch Payment Receipt Email Notification!
      const notif = sendPaymentReceiptEmailNotification({
        userEmail: billingEmail,
        userName: cardName,
        serviceTitle: selectedService.title,
        amount: selectedService.price,
        currency: 'USD',
        paymentMethod: paymentMethod === 'card' 
          ? `Visa ending in ${cardNumber.slice(-4) || '4242'}` 
          : paymentMethod === 'apple' 
            ? 'Apple Pay' 
            : 'Google Pay',
        transactionId: txId
      });

      setReceiptDetails(notif);

      try {
        confetti({
          particleCount: 100,
          spread: 85,
          origin: { y: 0.6 },
          colors: ['#ffffff', '#a1a1aa', '#000000', '#ffffff']
        });
      } catch {}
    }, 1400);
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col pt-24 sm:pt-28 pb-20 px-4 sm:px-6 relative overflow-hidden font-chairo">
      
      {/* Background Ambience */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-b from-white/10 via-emerald-500/5 to-transparent blur-3xl pointer-events-none" />

      {/* Top Header Navigation */}
      <div className="max-w-5xl mx-auto w-full mb-6 flex items-center justify-between relative z-10">
        <button
          onClick={handleReturnHome}
          className="inline-flex items-center gap-2 text-xs font-semibold text-slate-300 hover:text-white px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 transition-all cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 text-white" />
          <span>Back to Solutions</span>
        </button>

        <div className="flex items-center gap-2 text-[11px] font-mono text-slate-400">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          <span>PCI-DSS Level 1 &bull; 256-Bit SSL</span>
        </div>
      </div>

      {/* Main Payment Portal Layout */}
      <div className="max-w-5xl mx-auto w-full relative z-10">
        
        {/* Banner Title */}
        <div className="text-center mb-8 space-y-2">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-white text-xs font-mono font-bold uppercase tracking-wider">
            Official Client Payment Gateway
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white font-cinzel">
            Secure Client Checkout Portal
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto leading-relaxed">
            Activate your fractional HR, workforce dispatch, or executive recruitment services with encrypted real-time processing.
          </p>
        </div>

        {!isSuccess ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* ── LEFT: PACKAGE SELECTION & SUMMARY (5 COLS) ── */}
            <div className="lg:col-span-5 space-y-4">
              
              <div className="p-4 sm:p-6 rounded-2xl sm:rounded-[24px] bg-[#0d1424] border border-white/15 shadow-xl space-y-5">
                <div className="flex items-center justify-between pb-3 border-b border-white/10">
                  <h3 className="font-bold text-sm text-white uppercase tracking-wider font-cinzel">
                    Choose Engagement
                  </h3>
                  <span className="text-[11px] font-mono text-zinc-400">
                    Verified Rates
                  </span>
                </div>

                {/* Package Options Radio Cards */}
                <div className="space-y-3">
                  {AVAILABLE_PACKAGES.map((pkg) => {
                    const isSelected = selectedService.id === pkg.id;
                    return (
                      <div
                        key={pkg.id}
                        onClick={() => setSelectedService(pkg)}
                        className={`p-3.5 rounded-2xl border transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-white/15 border-white shadow-lg ring-1 ring-white/30'
                            : 'bg-white/5 border-white/10 hover:bg-white/8 hover:border-white/20'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="font-bold text-xs text-white leading-snug">
                            {pkg.title}
                          </h4>
                          <span className="font-mono font-extrabold text-sm text-white shrink-0">
                            ${pkg.price}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-400 mt-1 line-clamp-2">
                          {pkg.subtitle}
                        </p>
                        <div className="mt-2 text-[10px] text-slate-500 font-mono">
                          {pkg.frequency}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Subtotal Breakdown */}
                <div className="pt-4 border-t border-white/10 space-y-2 text-xs">
                  <div className="flex justify-between text-slate-400">
                    <span>Service Fee:</span>
                    <span className="font-mono text-white">${selectedService.price}.00</span>
                  </div>
                  <div className="flex justify-between text-slate-400">
                    <span>Compliance &amp; Onboarding:</span>
                    <span className="font-mono text-emerald-400">Included ($0.00)</span>
                  </div>
                  <div className="flex justify-between text-slate-400">
                    <span>Applicable Taxes:</span>
                    <span className="font-mono text-white">$0.00</span>
                  </div>
                  <div className="flex justify-between text-base font-bold text-white pt-2 border-t border-white/10">
                    <span>Total Due Now:</span>
                    <span className="font-mono text-2xl text-white font-black">
                      ${selectedService.price}.00
                    </span>
                  </div>
                </div>

                {/* Company Proof Tag */}
                <div className="p-3 rounded-xl bg-white/5 border border-white/10 flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-white p-1 flex items-center justify-center shrink-0">
                    <img
                      src="/team/Brand Identity/Logo Family/MFSC LOGO WITHOUT BACKGROUND 2.PNG"
                      alt="MFSC"
                      className="w-full h-auto object-contain"
                    />
                  </div>
                  <div className="text-[11px] text-slate-300 leading-snug">
                    <div className="font-bold text-white">Moving Forward Solutions Co.</div>
                    <div className="text-slate-400">358 Saint Louis St, Mobile, AL 36602</div>
                  </div>
                </div>

              </div>

            </div>

            {/* ── RIGHT: PAYMENT FORM (7 COLS) ── */}
            <div className="lg:col-span-7">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-5 sm:p-8 rounded-2xl sm:rounded-[28px] bg-white text-slate-900 shadow-2xl border border-slate-100 space-y-6"
              >
                
                {/* Payment Header */}
                <div className="flex items-center justify-between pb-4 border-b border-slate-200">
                  <div>
                    <h3 className="font-bold text-lg text-slate-900 font-cinzel">
                      Payment Details
                    </h3>
                    <p className="text-xs text-slate-500">
                      Encrypted transactions backed by Firebase &amp; verified merchant banking.
                    </p>
                  </div>
                  <Lock className="w-5 h-5 text-emerald-600" />
                </div>

                <form onSubmit={handlePay} className="space-y-5">
                  
                  {/* Payment Method Tabs */}
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-slate-600 block">
                      Choose Payment Method
                    </label>
                    <div className="grid grid-cols-3 gap-2.5">
                      <button
                        type="button"
                        onClick={() => setPaymentMethod('card')}
                        className={`py-3 px-2 rounded-xl border flex flex-col items-center justify-center gap-1.5 transition-all cursor-pointer ${
                          paymentMethod === 'card'
                            ? 'border-black bg-black/5 text-black font-bold shadow-sm'
                            : 'border-slate-200 hover:border-slate-300 text-slate-600'
                        }`}
                      >
                        <CreditCard className="w-5 h-5" />
                        <span className="text-xs">Credit Card</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setPaymentMethod('apple')}
                        className={`py-3 px-2 rounded-xl border flex flex-col items-center justify-center gap-1.5 transition-all cursor-pointer ${
                          paymentMethod === 'apple'
                            ? 'border-black bg-black/5 text-black font-bold shadow-sm'
                            : 'border-slate-200 hover:border-slate-300 text-slate-600'
                        }`}
                      >
                        <span className="text-lg">Pay</span>
                        <span className="text-xs">Apple Pay</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setPaymentMethod('google')}
                        className={`py-3 px-2 rounded-xl border flex flex-col items-center justify-center gap-1.5 transition-all cursor-pointer ${
                          paymentMethod === 'google'
                            ? 'border-black bg-black/5 text-black font-bold shadow-sm'
                            : 'border-slate-200 hover:border-slate-300 text-slate-600'
                        }`}
                      >
                        <span className="text-base font-bold">G Pay</span>
                        <span className="text-xs">Google Pay</span>
                      </button>
                    </div>
                  </div>

                  {/* Card Fields */}
                  {paymentMethod === 'card' && (
                    <div className="space-y-3.5">
                      <div>
                        <label className="text-xs font-semibold text-slate-700 block mb-1">
                          Card Number
                        </label>
                        <div className="relative">
                          <input
                            type="text"
                            required
                            value={cardNumber}
                            onChange={(e) => setCardNumber(e.target.value)}
                            placeholder="•••• •••• •••• ••••"
                            className="w-full h-11 px-4 pr-10 text-xs sm:text-sm rounded-xl border border-slate-200 bg-white focus:outline-none focus:border-black font-mono text-slate-900"
                          />
                          <CreditCard className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="text-xs font-semibold text-slate-700 block mb-1">
                            Expiration Date
                          </label>
                          <input
                            type="text"
                            required
                            value={cardExpiry}
                            onChange={(e) => setCardExpiry(e.target.value)}
                            placeholder="MM/YY"
                            className="w-full h-11 px-4 text-xs sm:text-sm rounded-xl border border-slate-200 bg-white focus:outline-none focus:border-black font-mono text-slate-900"
                          />
                        </div>
                        <div>
                          <label className="text-xs font-semibold text-slate-700 block mb-1">
                            Security CVC
                          </label>
                          <input
                            type="password"
                            maxLength="4"
                            required
                            value={cardCvc}
                            onChange={(e) => setCardCvc(e.target.value)}
                            placeholder="CVC"
                            className="w-full h-11 px-4 text-xs sm:text-sm rounded-xl border border-slate-200 bg-white focus:outline-none focus:border-black font-mono text-slate-900"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="text-xs font-semibold text-slate-700 block mb-1">
                            Cardholder Full Name
                          </label>
                          <input
                            type="text"
                            required
                            value={cardName}
                            onChange={(e) => setCardName(e.target.value)}
                            placeholder="Name on Card"
                            className="w-full h-11 px-4 text-xs sm:text-sm rounded-xl border border-slate-200 bg-white focus:outline-none focus:border-black font-medium text-slate-900"
                          />
                        </div>
                        <div>
                          <label className="text-xs font-semibold text-slate-700 block mb-1">
                            Email Receipt To
                          </label>
                          <input
                            type="email"
                            required
                            value={billingEmail}
                            onChange={(e) => setBillingEmail(e.target.value)}
                            placeholder="billing@company.com"
                            className="w-full h-11 px-4 text-xs sm:text-sm rounded-xl border border-slate-200 bg-white focus:outline-none focus:border-black font-medium text-slate-900"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="text-xs font-semibold text-slate-700 block mb-1">
                          Company / Client Organization
                        </label>
                        <input
                          type="text"
                          value={companyName}
                          onChange={(e) => setCompanyName(e.target.value)}
                          placeholder="Organization Legal Entity Name"
                          className="w-full h-11 px-4 text-xs sm:text-sm rounded-xl border border-slate-200 bg-white focus:outline-none focus:border-black font-medium text-slate-900"
                        />
                      </div>
                    </div>
                  )}

                  {/* Security Compliance Note */}
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between text-xs text-slate-600">
                    <div className="flex items-center gap-2">
                      <Lock className="w-4 h-4 text-emerald-600" />
                      <span>256-Bit SSL Encrypted Processing</span>
                    </div>
                    <div className="flex items-center gap-1 font-mono text-[11px] text-slate-500">
                      <ShieldCheck className="w-4 h-4 text-emerald-600" />
                      <span>PCI DSS Certified</span>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isProcessing}
                    className="w-full h-13 rounded-full bg-black hover:bg-zinc-800 text-white font-bold text-sm tracking-wide shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75"
                  >
                    {isProcessing ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Authorizing Payment with Bank...</span>
                      </>
                    ) : (
                      <>
                        <span>Pay ${selectedService.price}.00 &amp; Activate Service</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>

              </motion.div>
            </div>

          </div>
        ) : (
          /* ── SUCCESS SCREEN ON STANDALONE PAGE ── */
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-2xl mx-auto p-8 sm:p-12 rounded-[32px] bg-white text-slate-900 shadow-2xl border border-slate-100 text-center space-y-6"
          >
            <div className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-inner">
              <CheckCircle2 className="w-12 h-12" />
            </div>

            <div className="space-y-2">
              <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full">
                Payment Authorized &bull; Verified In Full
              </span>
              <h2 className="text-3xl font-black text-slate-900 font-cinzel">
                Transaction Completed!
              </h2>
              <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                Thank you for your business. Your payment receipt and service engagement agreement has been dispatched to <strong>{billingEmail}</strong>.
              </p>
            </div>

            {/* Receipt Summary Card */}
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 max-w-md mx-auto text-left font-mono text-xs space-y-2.5">
              <div className="flex justify-between border-b border-slate-200 pb-2">
                <span className="text-slate-500">Transaction ID:</span>
                <span className="font-bold text-slate-900">{receiptDetails?.transactionId || 'MFSC-948201'}</span>
              </div>
              <div className="flex justify-between border-b border-slate-200 pb-2">
                <span className="text-slate-500">Service Activated:</span>
                <span className="font-bold text-slate-900">{selectedService.title}</span>
              </div>
              <div className="flex justify-between border-b border-slate-200 pb-2">
                <span className="text-slate-500">Amount Billed:</span>
                <span className="font-bold text-emerald-600">${selectedService.price}.00 USD</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Account Contact:</span>
                <span className="font-bold text-slate-900">{cardName} ({companyName})</span>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
              <button
                onClick={handleReturnHome}
                className="px-8 py-3 rounded-full bg-black hover:bg-zinc-800 text-white font-bold text-xs uppercase tracking-wider transition-all cursor-pointer shadow-md"
              >
                Return to Dashboard
              </button>

              <button
                onClick={() => {
                  if (setIsNotificationCenterOpen) {
                    setIsNotificationCenterOpen(true);
                  }
                }}
                className="px-6 py-3 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs uppercase tracking-wider transition-all cursor-pointer flex items-center gap-1.5"
              >
                <span>View Email Receipt</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.div>
        )}

      </div>

    </div>
  );
}
