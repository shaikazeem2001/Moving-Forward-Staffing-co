import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowLeft, 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  User, 
  AlertCircle, 
  CheckCircle2, 
  Loader2, 
  ShieldCheck,
  Building
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function AuthPage({ setActiveTab }) {
  const { 
    login, 
    signup, 
    loginWithGoogle, 
    loginWithApple, 
    loginWithFacebook, 
    resetPassword,
    currentUser,
    logout
  } = useAuth();

  const [authMode, setAuthMode] = useState('login'); // 'login' | 'signup'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [forgotPasswordMode, setForgotPasswordMode] = useState(false);

  const handleReturnHome = () => {
    if (setActiveTab) {
      setActiveTab('home');
    }
    window.location.hash = 'home';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (!email || (!forgotPasswordMode && !password)) {
      setErrorMsg('Please enter all required fields.');
      return;
    }

    setLoading(true);

    try {
      if (forgotPasswordMode) {
        await resetPassword(email);
        setSuccessMsg(`Password reset instructions have been dispatched to ${email}`);
        setLoading(false);
        return;
      }

      if (authMode === 'login') {
        await login(email, password, rememberMe);
        setSuccessMsg('Successfully signed in! A login security notification has been dispatched.');
      } else {
        await signup(email, password, fullName, rememberMe);
        setSuccessMsg('Account registered successfully! Welcome email notification has been dispatched.');
      }

      setTimeout(() => {
        handleReturnHome();
      }, 1200);
    } catch (err) {
      setErrorMsg(err.message || 'Authentication error. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  const handleSocialAuth = async (provider) => {
    setErrorMsg('');
    setLoading(true);
    try {
      if (provider === 'google') await loginWithGoogle(rememberMe);
      if (provider === 'apple') await loginWithApple(rememberMe);
      if (provider === 'facebook') await loginWithFacebook(rememberMe);

      setSuccessMsg(`Signed in with ${provider.charAt(0).toUpperCase() + provider.slice(1)}! Notification dispatched.`);
      setTimeout(() => {
        handleReturnHome();
      }, 1000);
    } catch (err) {
      setErrorMsg(err.message || 'Social sign-in failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col pt-24 sm:pt-28 pb-16 px-4 sm:px-6 relative overflow-hidden font-chairo">
      
      {/* Background Ambience */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-b from-white/10 via-white/5 to-transparent blur-3xl pointer-events-none" />

      {/* Top Breadcrumb & Return Action */}
      <div className="max-w-4xl mx-auto w-full mb-6 flex items-center justify-between relative z-10">
        <button
          onClick={handleReturnHome}
          className="inline-flex items-center gap-2 text-xs font-semibold text-slate-300 hover:text-white px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 transition-all cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 text-white" />
          <span>Return to Website</span>
        </button>

        <div className="inline-flex items-center gap-2 text-[11px] font-mono text-slate-400">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          <span>Firebase Auth 256-bit SSL</span>
        </div>
      </div>

      {/* Standalone Authentication Box (Exact Image 1 Design with MFSC Logo) */}
      <div className="max-w-4xl mx-auto w-full relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className="w-full bg-white rounded-2xl sm:rounded-[36px] shadow-[0_25px_80px_rgba(0,0,0,0.55)] overflow-hidden border border-slate-100 flex flex-col md:flex-row text-slate-900"
        >
          
          {/* ── LEFT COLUMN: FORM DETAILS (MATCHING IMAGE 1 EXACTLY) ── */}
          <div className="w-full md:w-1/2 p-5 sm:p-10 flex flex-col justify-center">
            
            {/* Top Home Icon matching Image 1 */}
            <div className="mb-4">
              <span className="text-2xl" role="img" aria-label="House">
                🏠
              </span>
            </div>

            {/* Heading & Subtitle */}
            <div className="space-y-1 mb-6">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight font-sans">
                {forgotPasswordMode 
                  ? 'Reset password' 
                  : authMode === 'login' 
                    ? 'Welcome home' 
                    : 'Create an account'}
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 font-normal">
                {forgotPasswordMode 
                  ? 'Enter your email to receive recovery instructions.' 
                  : 'Please enter your details.'}
              </p>
            </div>

            {/* Error & Success Alerts */}
            {errorMsg && (
              <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2 animate-in fade-in">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            {successMsg && (
              <div className="mb-4 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2 animate-in fade-in">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{successMsg}</span>
              </div>
            )}

            {/* Input Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* Full Name for Sign Up */}
              {authMode === 'signup' && !forgotPasswordMode && (
                <div className="relative">
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Full name"
                    className="w-full h-11.5 px-4 pr-10 text-xs sm:text-sm rounded-full border border-slate-200 bg-white placeholder:text-slate-400 focus:outline-none focus:border-[#20367a] focus:ring-2 focus:ring-[#20367a]/15 transition-all font-medium text-slate-900"
                  />
                  <User className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                </div>
              )}

              {/* Email Input with Mail Icon */}
              <div className="relative">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email"
                  className="w-full h-11.5 px-4 pr-10 text-xs sm:text-sm rounded-full border border-slate-200 bg-white placeholder:text-slate-400 focus:outline-none focus:border-[#20367a] focus:ring-2 focus:ring-[#20367a]/15 transition-all font-medium text-slate-900"
                />
                <Mail className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              </div>

              {/* Password Input with Reveal Eye Icon */}
              {!forgotPasswordMode && (
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Password"
                    className="w-full h-11.5 px-4 pr-10 text-xs sm:text-sm rounded-full border border-slate-200 bg-white placeholder:text-slate-400 focus:outline-none focus:border-[#20367a] focus:ring-2 focus:ring-[#20367a]/15 transition-all font-medium text-slate-900"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              )}

              {/* Options Row: Remember for 30 days & Forgot Password? */}
              {!forgotPasswordMode && (
                <div className="flex items-center justify-between text-xs pt-1">
                  <label className="flex items-center gap-2 cursor-pointer select-none text-slate-600">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="w-3.5 h-3.5 rounded border-slate-300 text-[#20367a] focus:ring-[#20367a]/30 cursor-pointer"
                    />
                    <span>Remember for 30 days</span>
                  </label>

                  <button
                    type="button"
                    onClick={() => setForgotPasswordMode(true)}
                    className="text-slate-400 hover:text-slate-700 font-medium cursor-pointer"
                  >
                    Forgot password?
                  </button>
                </div>
              )}

              {/* Solid Pill Action Button (Image 1 Dark Navy Pill) */}
              <button
                type="submit"
                disabled={loading}
                className="w-full h-11 sm:h-12 rounded-full bg-black hover:bg-zinc-800 text-white font-semibold text-xs sm:text-sm tracking-wide shadow-md hover:shadow-lg transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70 mt-2"
              >
                {loading && <Loader2 className="w-4 h-4 animate-spin" />}
                <span>
                  {forgotPasswordMode 
                    ? 'Send Reset Link' 
                    : authMode === 'login' 
                      ? 'Login' 
                      : 'Create Account'}
                </span>
              </button>
            </form>

            {/* Social Auth Section */}
            {!forgotPasswordMode && (
              <>
                {/* "or" Divider */}
                <div className="relative flex items-center justify-center my-5">
                  <div className="border-t border-slate-200 w-full" />
                  <span className="bg-white px-3 text-xs text-slate-400">or</span>
                  <div className="border-t border-slate-200 w-full" />
                </div>

                {/* Circular Social Buttons: Apple, Google, Facebook */}
                <div className="flex items-center justify-center gap-4">
                  
                  {/* Apple */}
                  <button
                    type="button"
                    onClick={() => handleSocialAuth('apple')}
                    className="w-10 h-10 rounded-full border border-slate-200 hover:border-slate-400 hover:bg-slate-50 flex items-center justify-center transition-all cursor-pointer"
                    title="Sign in with Apple"
                    aria-label="Sign in with Apple"
                  >
                    <svg className="w-4 h-4 fill-current text-slate-900" viewBox="0 0 170 170">
                      <path d="M150.37 130.25c-2.45 5.66-5.35 10.87-8.71 15.66-4.58 6.53-8.33 11.05-11.22 13.56-4.48 4.12-9.28 6.23-14.42 6.35-3.69 0-8.14-1.05-13.32-3.18-5.19-2.12-9.97-3.17-14.34-3.17-4.58 0-9.49 1.05-14.75 3.17-5.26 2.13-9.5 3.24-12.74 3.35-4.35.13-9.16-1.9-14.42-6.08-3.69-3.04-7.66-7.85-11.91-14.42-6.52-10.09-11.45-21.2-14.77-33.34-3.32-12.14-4.98-23.77-4.98-34.9 0-14.47 3.65-26.69 10.95-36.66 7.3-9.97 16.59-15.08 27.87-15.34 5.37 0 11.16 1.41 17.37 4.23 6.21 2.82 10.05 4.29 11.51 4.41 1.7-.24 5.79-1.8 12.28-4.68 6.49-2.88 12.24-4.14 17.26-3.77 13.43.98 24.23 5.95 32.41 14.92-11.83 7.15-17.61 17.15-17.34 30.01.27 10.42 4.16 19.16 11.67 26.23 7.51 7.07 16.54 11.11 27.09 12.12-2.12 6.53-4.54 13.06-7.25 19.59zM119.22 33.15c0-7.85 2.76-15.32 8.28-22.41 5.52-7.09 12.44-11.38 20.76-12.87.52 7.82-2.03 15.22-7.65 22.2-5.62 6.98-12.76 11.33-21.39 13.08z"/>
                    </svg>
                  </button>

                  {/* Google */}
                  <button
                    type="button"
                    onClick={() => handleSocialAuth('google')}
                    className="w-10 h-10 rounded-full border border-slate-200 hover:border-slate-400 hover:bg-slate-50 flex items-center justify-center transition-all cursor-pointer"
                    title="Sign in with Google"
                    aria-label="Sign in with Google"
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24">
                      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
                    </svg>
                  </button>

                  {/* Facebook */}
                  <button
                    type="button"
                    onClick={() => handleSocialAuth('facebook')}
                    className="w-10 h-10 rounded-full border border-slate-200 hover:border-slate-400 hover:bg-slate-50 flex items-center justify-center transition-all cursor-pointer"
                    title="Sign in with Facebook"
                    aria-label="Sign in with Facebook"
                  >
                    <svg className="w-4 h-4 fill-[#1877F2]" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    </svg>
                  </button>

                </div>
              </>
            )}

            {/* Bottom Switch between Login and Sign Up */}
            <div className="mt-6 text-center text-xs text-slate-500">
              {forgotPasswordMode ? (
                <button
                  type="button"
                  onClick={() => setForgotPasswordMode(false)}
                  className="text-slate-950 font-bold hover:underline cursor-pointer"
                >
                  Back to login
                </button>
              ) : authMode === 'login' ? (
                <span>
                  Don't have an account?{' '}
                  <button
                    type="button"
                    onClick={() => setAuthMode('signup')}
                    className="text-slate-950 font-bold hover:underline cursor-pointer"
                  >
                    Sign up
                  </button>
                </span>
              ) : (
                <span>
                  Already have an account?{' '}
                  <button
                    type="button"
                    onClick={() => setAuthMode('login')}
                    className="text-slate-950 font-bold hover:underline cursor-pointer"
                  >
                    Log in
                  </button>
                </span>
              )}
            </div>

          </div>

          {/* ── RIGHT COLUMN: REPLACED BLUE COLOR WITH MFSC LOGO (USER SPECIFICATION) ── */}
          <div className="w-full md:w-1/2 p-3 sm:p-4">
            <div className="w-full h-full min-h-[350px] md:min-h-[540px] rounded-[22px] sm:rounded-[28px] bg-gradient-to-br from-black via-[#0a0a0a] to-[#111111] p-8 sm:p-10 flex flex-col items-center justify-between text-center relative overflow-hidden border border-white/10 shadow-inner">
              
              {/* Ambient Gradients */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

              {/* Top Brand Tag */}
              <div className="relative z-10 inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-white text-[11px] font-mono tracking-wider uppercase font-semibold">
                <span>Moving Forward Solutions</span>
              </div>

              {/* Central Prominent MFSC Logo */}
              <div className="relative z-10 my-auto flex flex-col items-center justify-center space-y-4 max-w-xs">
                <div className="p-6 rounded-2xl bg-white/95 border border-white/20 shadow-2xl flex items-center justify-center transform hover:scale-105 transition-transform duration-300">
                  <img 
                    src="/team/Brand Identity/Logo Family/MFSC LOGO WITHOUT BACKGROUND 2.PNG" 
                    alt="MFSC Logo"
                    className="w-48 sm:w-56 h-auto object-contain select-none"
                  />
                </div>

                <div className="space-y-1.5 pt-2">
                  <div className="text-white font-cinzel font-bold text-sm sm:text-base tracking-wider uppercase">
                    Executive Workforce Portal
                  </div>
                  <p className="text-slate-300 text-xs leading-relaxed max-w-xs">
                    Connecting ambitious talent and Gulf Coast enterprises through verified recruitment &amp; fractional HR leadership.
                  </p>
                </div>
              </div>

              {/* Bottom Regulatory Proof Points */}
              <div className="relative z-10 w-full pt-4 border-t border-white/10 flex items-center justify-between text-[11px] text-slate-400 font-mono">
                <span>OSHA 1910/1926</span>
                <span className="text-white">•</span>
                <span>E-Verify Federal</span>
                <span className="text-white">•</span>
                <span>SHRM Aligned</span>
              </div>

            </div>
          </div>

        </motion.div>
      </div>

    </div>
  );
}
