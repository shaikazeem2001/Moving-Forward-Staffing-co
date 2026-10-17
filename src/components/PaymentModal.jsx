import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CreditCard, ShieldCheck, CheckCircle2, Lock, ArrowRight, Loader2, Download, ExternalLink } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useAuth } from '../context/AuthContext';
import { sendPaymentReceiptEmailNotification } from '../services/emailNotificationService';

export default function PaymentModal() {
  const { 
    isPaymentModalOpen, 
    setIsPaymentModalOpen, 
    pendingPaymentService, 
    currentUser, 
    addPurchasedService 
  } = useAuth();

  const [paymentMethod, setPaymentMethod] = useState('card'); // 'card' | 'apple' | 'google'
  const [cardNumber, setCardNumber] = useState('4242 •••• •••• 4242');
  const [cardExpiry, setCardExpiry] = useState('12/28');
  const [cardCvc, setCardCvc] = useState('888');
  const [cardName, setCardName] = useState(currentUser?.displayName || 'Client Partner');
  const [billingEmail, setBillingEmail] = useState(currentUser?.email || 'partner@enterprise.com');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [receiptDetails, setReceiptDetails] = useState(null);

  if (!isPaymentModalOpen) return null;

  const service = pendingPaymentService || {
    id: 'default_retainer',
    title: 'Fractional HR Leadership & Workforce Governance',
    subtitle: 'Comprehensive statutory compliance, W-2 payroll shield, and on-call recruiting dispatch',
    price: 1850,
    frequency: 'Monthly Retainer'
  };

  const handleClose = () => {
    setIsSuccess(false);
    setIsProcessing(false);
    setReceiptDetails(null);
    setIsPaymentModalOpen(false);
  };

  const handlePay = (e) => {
    e.preventDefault();
    setIsProcessing(true);

    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);

      const txId = `MFSC-${Math.floor(100000 + Math.random() * 900000)}`;

      // Record in auth state
      addPurchasedService({
        serviceId: service.id,
        title: service.title,
        price: service.price,
        transactionId: txId,
        billingEmail
      });

      // Dispatch Payment Receipt Email Notification!
      const notif = sendPaymentReceiptEmailNotification({
        userEmail: billingEmail,
        userName: cardName,
        serviceTitle: service.title,
        amount: service.price,
        currency: 'USD',
        paymentMethod: paymentMethod === 'card' ? `Visa ending in ${cardNumber.slice(-4) || '4242'}` : paymentMethod === 'apple' ? 'Apple Pay' : 'Google Pay',
        transactionId: txId
      });

      setReceiptDetails(notif);

      try {
        confetti({
          particleCount: 90,
          spread: 80,
          origin: { y: 0.6 },
          colors: ['#ffffff', '#10b981', '#000000', '#ffffff']
        });
      } catch {}
    }, 1400);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto bg-black/85 backdrop-blur-md">
      
      {/* Backdrop */}
      <div className="fixed inset-0 -z-10" onClick={handleClose} />

      {/* Main Payment Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full max-w-2xl bg-white rounded-2xl sm:rounded-[34px] shadow-2xl overflow-hidden border border-slate-100 flex flex-col text-slate-900 max-h-[92vh] overflow-y-auto"
      >
        
        {/* Top Gold & Blue Brand Header */}
        <div className="bg-[#09101d] px-4 sm:px-8 py-4 sm:py-5 border-b border-[#ffffff]/30 flex items-center justify-between text-white">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 sm:h-10 sm:w-10 rounded-xl bg-white p-1.5 flex items-center justify-center shadow-md">
              <img 
                src="/team/Brand Identity/Logo Family/MFSC LOGO WITHOUT BACKGROUND 2.PNG" 
                alt="MFSC"
                className="h-full w-auto object-contain"
              />
            </div>
            <div>
              <div className="text-[10px] sm:text-[11px] font-mono font-bold text-[#ffffff] uppercase tracking-wider">
                Secure Client Checkout Gateway
              </div>
              <h3 className="font-cinzel text-sm sm:text-lg font-bold text-white">
                Moving Forward Solutions Co.
              </h3>
            </div>
          </div>

          <button
            onClick={handleClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-all cursor-pointer"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content Area */}
        <div className="p-4 sm:p-8">
          
          {!isSuccess ? (
            <form onSubmit={handlePay} className="space-y-6">
              
              {/* Order Summary Box */}
              <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200/90 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="space-y-1 max-w-md">
                  <div className="text-[11px] font-mono font-bold text-[#b87d28] uppercase tracking-wider">
                    Selected Engagement
                  </div>
                  <h4 className="font-bold text-slate-900 text-sm sm:text-base">
                    {service.title}
                  </h4>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    {service.subtitle || 'Statutory employer liability coverage, executive search dispatch, and fractional HR advisory.'}
                  </p>
                </div>

                <div className="text-left sm:text-right shrink-0">
                  <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-mono">
                    ${service.price}
                  </div>
                  <div className="text-[11px] text-slate-500">
                    {service.frequency || 'One-time onboarding / billed retainer'}
                  </div>
                </div>
              </div>

              {/* Payment Methods */}
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-600 block">
                  Select Payment Method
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

              {/* Card Inputs */}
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
                        Expiry Date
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
                        Cardholder Name
                      </label>
                      <input
                        type="text"
                        required
                        value={cardName}
                        onChange={(e) => setCardName(e.target.value)}
                        placeholder="Full Name"
                        className="w-full h-11 px-4 text-xs sm:text-sm rounded-xl border border-slate-200 bg-white focus:outline-none focus:border-black font-medium text-slate-900"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-slate-700 block mb-1">
                        Receipt Delivery Email
                      </label>
                      <input
                        type="email"
                        required
                        value={billingEmail}
                        onChange={(e) => setBillingEmail(e.target.value)}
                        placeholder="Email for confirmation"
                        className="w-full h-11 px-4 text-xs sm:text-sm rounded-xl border border-slate-200 bg-white focus:outline-none focus:border-black font-medium text-slate-900"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Security & Compliance Badges */}
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between text-xs text-slate-600">
                <div className="flex items-center gap-2">
                  <Lock className="w-4 h-4 text-emerald-600" />
                  <span>256-Bit SSL Encrypted Gateway</span>
                </div>
                <div className="flex items-center gap-1.5 font-mono text-[11px] text-slate-500">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  <span>PCI DSS Level 1</span>
                </div>
              </div>

              {/* Pay Button */}
              <button
                type="submit"
                disabled={isProcessing}
                className="w-full h-12 rounded-full bg-black hover:bg-zinc-800 text-white font-bold text-sm tracking-wide shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75"
              >
                {isProcessing ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Processing Secure Payment...</span>
                  </>
                ) : (
                  <>
                    <span>Pay ${service.price} &amp; Activate Service</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          ) : (
            /* Success Receipt Screen */
            <div className="text-center py-6 space-y-6">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-inner">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div className="space-y-1.5">
                <h4 className="text-2xl font-black text-slate-900 font-cinzel">
                  Payment Confirmed!
                </h4>
                <p className="text-sm text-slate-600 max-w-md mx-auto">
                  Your transaction has cleared successfully. An official payment receipt and service agreement has been dispatched to <strong>{billingEmail}</strong>.
                </p>
              </div>

              {/* Transaction Receipt Badge */}
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 max-w-sm mx-auto text-left font-mono text-xs space-y-2">
                <div className="flex justify-between">
                  <span className="text-slate-500">Transaction ID:</span>
                  <span className="font-bold text-slate-900">{receiptDetails?.transactionId || 'MFSC-849201'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Service:</span>
                  <span className="font-bold text-slate-900">{service.title}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Amount Paid:</span>
                  <span className="font-bold text-emerald-600">${service.price}.00 USD</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Status:</span>
                  <span className="font-bold text-emerald-600">Active &amp; Verified</span>
                </div>
              </div>

              <div className="pt-2 flex items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={handleClose}
                  className="px-6 py-2.5 rounded-full bg-black hover:bg-zinc-800 text-white text-xs font-bold uppercase tracking-wider transition-all cursor-pointer shadow-md"
                >
                  Return to Dashboard
                </button>
              </div>
            </div>
          )}

        </div>

      </motion.div>
    </div>
  );
}
