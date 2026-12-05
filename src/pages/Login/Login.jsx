import { useState } from 'react';
import logoIcon from '../../assets/flowlytics-logo 2.png';
import dashboardIllustration from '../../assets/Screenshot_2026-10-30_194212-removebg-preview 2.png';
import { useNavigate } from 'react-router-dom';
import useAuth from '../../contexts/useAuth';

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [authError, setAuthError] = useState('');

  const navigate = useNavigate();
  const { signIn, signUp } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setAuthError('');
    setBusy(true);

    const formData = new FormData(e.currentTarget);
    const email = String(formData.get('email') || '').trim();
    const password = String(formData.get('password') || '');

    try {
      if (isLogin) {
        await signIn(email, password, formData.get('rememberMe') === 'on');
      } else {
        const displayName = String(formData.get('displayName') || '').trim();
        const confirmPassword = String(formData.get('confirmPassword') || '');
        if (password !== confirmPassword) {
          throw new Error('Passwords do not match.');
        }
        await signUp(email, password, displayName);
      }
      navigate('/dashboard', { replace: true });
    } catch (error) {
      setAuthError(getAuthErrorMessage(error));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-white text-[#152544] relative overflow-hidden">
      {/* ================= القسم الأيسر ================= */}
      <div className="w-full lg:w-1/2 relative flex flex-col justify-between p-8 sm:p-12 lg:px-16 lg:py-10 bg-[#E4EFF8] overflow-hidden">
        {/* الدوائر الخلفية الزخرفية */}
        <div className="pointer-events-none absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-[#99C5E4]/65" />
        <div className="pointer-events-none absolute top-1/3 -right-24 w-96 h-96 rounded-full bg-white/40" />

        {/* اللوجو */}
        <div className="relative z-10 flex items-center gap-3">
          <img src={logoIcon} alt="Flowlytics Logo" className="w-10 h-10 object-contain" />
          <div>
            <h2 className="text-xl font-bold tracking-tight leading-none text-[#2273B6]">
              Flowlytics
            </h2>
            <p className="text-xs font-medium mt-1 text-slate-500">
              Smart Project Management &amp; Team Analytics
            </p>
          </div>
        </div>

        {/* العنوان الرئيسي والمميزات */}
        <div className="relative z-10 my-8 lg:my-auto pt-4">
          <h1 className="text-3xl sm:text-4xl font-extrabold leading-tight tracking-tight text-[#152544]">
            Plan smarter <br />
            Work better <br />
            <span className="text-[#2273B6]">Achieve more.</span>
          </h1>

          <p className="mt-4 text-sm leading-relaxed max-w-md text-slate-600">
            Flowlytics helps teams manage projects, track progress, and make data-driven decisions — all in one place.
          </p>

          {/* أيقونات المميزات الأربعة */}
          <div className="grid grid-cols-4 gap-3 sm:gap-5 mt-8 max-w-md">
            <FeatureBadge
              label="Project Management"
              icon={
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                </svg>
              }
            />
            <FeatureBadge
              label="Team Collaboration"
              icon={
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              }
            />
            <FeatureBadge
              label="Advanced Analytics"
              icon={
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              }
            />
            <FeatureBadge
              label="AI Assistant"
              icon={
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                </svg>
              }
            />
          </div>

          {/* صورة اللابتوب */}
          <div className="mt-8 relative">
            <img
              src={dashboardIllustration}
              alt="Flowlytics Dashboard Preview"
              className="w-full max-w-md object-contain drop-shadow-sm"
            />
          </div>
        </div>

        {/* حقوق الملكية */}
        <p className="relative z-10 text-xs font-medium text-slate-600">
          © 2026 Flowlytics. All rights reserved.
        </p>
      </div>

      {/* ================= القسم الأيمن ================= */}
      <div className="w-full lg:w-1/2 relative flex flex-col justify-center items-center p-6 sm:p-10 lg:p-12 bg-white">
        {/* الدوائر الزرقاء في زوايا القسم الأيمن */}
        <div className="pointer-events-none hidden sm:block absolute -top-16 -right-16 w-44 h-44 rounded-full bg-[#99C5E4]/80" />
        <div className="pointer-events-none hidden sm:block absolute -bottom-20 -right-12 w-52 h-52 rounded-full bg-[#99C5E4]/80" />

        <div className="w-full max-w-md relative z-10">
          {/* ترويسة الفورم */}
          <div className="mb-6">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight flex items-center gap-2 text-[#152544]">
              {isLogin ? (
                <>
                  Welcome back! <span className="text-2xl">👋</span>
                </>
              ) : (
                'Create your account'
              )}
            </h2>
            <p className="text-sm mt-1 text-slate-500">
              {isLogin ? (
                <>
                  Log in to your <span className="font-semibold text-[#2273B6]">Flowlytics</span> account and continue managing your projects.
                </>
              ) : (
                <>
                  Start managing your projects with <span className="font-semibold text-[#2273B6]">Flowlytics</span> in minutes.
                </>
              )}
            </p>
          </div>

          {/* كارت الفورم */}
          <form
            onSubmit={handleSubmit}
            className="border rounded-2xl p-6 sm:p-7 space-y-4 bg-white border-slate-100 shadow-lg shadow-slate-200/50"
          >
            {/* حقل الاسم الكامل (Sign Up فقط) */}
            {!isLogin && (
              <div>
                <label className="block text-xs font-semibold mb-1.5 text-[#152544]">
                  Full Name
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-3.5 flex items-center text-slate-400">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </span>
                  <input
                    type="text"
                    name="displayName"
                    required
                    placeholder="Your full name"
                    className="w-full pl-10 pr-4 py-2.5 text-sm rounded-lg border border-slate-200 bg-slate-50/50 text-[#152544] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:border-[#2273B6] focus:ring-[#2273B6]/15 transition-all"
                  />
                </div>
              </div>
            )}

            {/* حقل الإيميل */}
            <div>
              <label className="block text-xs font-semibold mb-1.5 text-[#152544]">
                Email Address
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-3.5 flex items-center text-slate-400">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </span>
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="you@example.com"
                  className="w-full pl-10 pr-4 py-2.5 text-sm rounded-lg border border-slate-200 bg-slate-50/50 text-[#152544] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:border-[#2273B6] focus:ring-[#2273B6]/15 transition-all"
                />
              </div>
            </div>

            {/* حقول الباسورد */}
            {isLogin ? (
              <div>
                <label className="block text-xs font-semibold mb-1.5 text-[#152544]">
                  Password
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-3.5 flex items-center text-slate-400">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                  </span>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    required
                    placeholder="Enter your password"
                    className="w-full pl-10 pr-10 py-2.5 text-sm rounded-lg border border-slate-200 bg-slate-50/50 text-[#152544] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:border-[#2273B6] focus:ring-[#2273B6]/15 transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-3 flex items-center text-slate-400 hover:text-slate-600 cursor-pointer"
                  >
                    <EyeIcon open={showPassword} />
                  </button>
                </div>
              </div>
            ) : (
              <div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold mb-1.5 text-[#152544]">
                      Password
                    </label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-3 flex items-center text-slate-400">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                        </svg>
                      </span>
                      <input
                        type={showPassword ? 'text' : 'password'}
                        name="password"
                        required
                        placeholder="Create password"
                        className="w-full pl-9 pr-8 py-2 text-xs rounded-lg border border-slate-200 bg-slate-50/50 text-[#152544] placeholder:text-slate-400 focus:outline-none focus:border-[#2273B6] transition-all"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute inset-y-0 right-2.5 flex items-center text-slate-400 cursor-pointer"
                      >
                        <EyeIcon open={showPassword} />
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold mb-1.5 text-[#152544]">
                      Confirm Password
                    </label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-3 flex items-center text-slate-400">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                        </svg>
                      </span>
                      <input
                        type={showConfirmPassword ? 'text' : 'password'}
                        name="confirmPassword"
                        required
                        placeholder="Repeat password"
                        className="w-full pl-9 pr-8 py-2 text-xs rounded-lg border border-slate-200 bg-slate-50/50 text-[#152544] placeholder:text-slate-400 focus:outline-none focus:border-[#2273B6] transition-all"
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="absolute inset-y-0 right-2.5 flex items-center text-slate-400 cursor-pointer"
                      >
                        <EyeIcon open={showConfirmPassword} />
                      </button>
                    </div>
                  </div>
                </div>
                <p className="text-xs text-slate-400 mt-1.5">
                  Use at least 6 characters.
                </p>
              </div>
            )}

            {!isLogin && (
              <p className="rounded-lg px-3 py-2 text-xs bg-slate-50 text-slate-600">
                New accounts start as workspace owners. You can invite teammates later.
              </p>
            )}

            {/* Remember me / Terms */}
            {isLogin ? (
              <div className="flex items-center justify-between text-xs pt-0.5">
                <label className="flex items-center gap-2 cursor-pointer text-slate-600">
                  <input
                    type="checkbox"
                    name="rememberMe"
                    defaultChecked
                    className="w-3.5 h-3.5 rounded accent-[#2273B6] cursor-pointer"
                  />
                  Remember me
                </label>
              </div>
            ) : (
              <label className="flex items-center gap-2 cursor-pointer text-xs pt-0.5 text-slate-600">
                <input
                  type="checkbox"
                  required
                  defaultChecked
                  className="w-3.5 h-3.5 rounded accent-[#2273B6] cursor-pointer"
                />
                <span>
                  I agree to the{' '}
                  <a href="#terms" className="font-semibold hover:underline text-[#2273B6]">
                    Terms of Service
                  </a>{' '}
                  and{' '}
                  <a href="#privacy" className="font-semibold hover:underline text-[#2273B6]">
                    Privacy Policy
                  </a>
                </span>
              </label>
            )}

            {authError && (
              <p role="alert" className="text-sm text-red-600">
                {authError}
              </p>
            )}

            <button
              type="submit"
              disabled={busy}
              className="w-full py-2.5 px-4 bg-[#2273B6] hover:bg-[#1B5E96] active:scale-99 text-white font-semibold text-sm rounded-lg shadow-sm transition-all cursor-pointer disabled:cursor-not-allowed disabled:opacity-60"
            >
              {busy ? 'Please wait...' : isLogin ? 'Login' : 'Create Account'}
            </button>
          </form>

          {/* رابط التبديل */}
          <p className="text-center text-xs mt-5 text-slate-500">
            {isLogin ? "Don't have an account? " : 'Already have an account? '}
            <button
              type="button"
              onClick={() => setIsLogin(!isLogin)}
              className="font-bold hover:underline cursor-pointer text-[#2273B6]"
            >
              {isLogin ? 'Sign Up' : 'Login'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}

function getAuthErrorMessage(error) {
  const messages = {
    'auth/email-already-in-use': 'An account already exists for this email.',
    'auth/invalid-email': 'Enter a valid email address.',
    'auth/invalid-credential': 'The email or password is incorrect.',
    'auth/user-disabled': 'This account has been disabled.',
    'auth/weak-password': 'Choose a stronger password.',
    'auth/too-many-requests': 'Too many attempts. Please wait and try again.',
    'auth/network-request-failed': 'Network error. Check your connection and try again.',
    'auth/operation-not-allowed': 'Email/password sign-in is not enabled in Firebase Authentication.',
    'permission-denied': 'Firebase denied workspace setup. Confirm the Firestore security rules are deployed.',
  };

  return messages[error.code] || error.message || 'Authentication failed. Please try again.';
}

/* ================= مكونات فرعية ================= */

function FeatureBadge({ icon, label }) {
  return (
    <div className="flex flex-col items-start gap-2">
      <div className="w-11 h-11 rounded-xl flex items-center justify-center shadow-xs bg-[#99C5E4] text-[#152544]">
        {icon}
      </div>
      <span className="text-xs font-semibold leading-tight text-[#152544]">
        {label}
      </span>
    </div>
  );
}

function EyeIcon({ open }) {
  if (open) {
    return (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
      </svg>
    );
  }
  return (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
    </svg>
  );
} 