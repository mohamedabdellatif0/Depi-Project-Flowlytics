import React, { useState } from 'react';
import logoIcon from '../../assets/flowlytics-logo 2.png';
import dashboardIllustration from '../../assets/Screenshot_2026-10-30_194212-removebg-preview 2.png';
import { useNavigate } from 'react-router-dom';
export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [accountType, setAccountType] = useState('owner');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate('/Dashboard');
    console.log(isLogin ? 'Logging in...' : 'Signing up...', { accountType });
  };

  return (
    <div
      className={`min-h-screen flex flex-col lg:flex-row transition-colors duration-300 relative overflow-hidden ${
        darkMode ? 'bg-slate-950 text-slate-100' : 'bg-white text-[#152544]'
      }`}
    >
      {/* زرار التبديل بين Light و Dark Mode */}
      <button
        type="button"
        onClick={() => setDarkMode(!darkMode)}
        aria-label="Toggle Theme"
        className={`fixed top-5 right-5 z-50 p-2.5 rounded-full border shadow-md hover:scale-105 transition-all cursor-pointer ${
          darkMode
            ? 'bg-slate-800 border-slate-700 text-amber-400'
            : 'bg-white border-slate-200 text-[#152544]'
        }`}
      >
        {darkMode ? (
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
          </svg>
        ) : (
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
          </svg>
        )}
      </button>

      {/* ================= القسم الأيسر ================= */}
      <div
        className={`w-full lg:w-1/2 relative flex flex-col justify-between p-8 sm:p-12 lg:px-16 lg:py-10 overflow-hidden transition-colors duration-300 ${
          darkMode ? 'bg-slate-900' : 'bg-[#E4EFF8]'
        }`}
      >
        {/* الدوائر الخلفية الزخرفية (بدون أي أقواس مربعة) */}
        <div
          className={`pointer-events-none absolute -bottom-24 -left-24 w-80 h-80 rounded-full ${
            darkMode ? 'bg-sky-500/10' : 'bg-[#99C5E4]/65'
          }`}
        />
        <div
          className={`pointer-events-none absolute top-1/3 -right-24 w-96 h-96 rounded-full ${
            darkMode ? 'bg-slate-800/40' : 'bg-white/40'
          }`}
        />

        {/* اللوجو */}
        <div className="relative z-10 flex items-center gap-3">
          <img src={logoIcon} alt="Flowlytics Logo" className="w-10 h-10 object-contain" />
          <div>
            <h2 className={`text-xl font-bold tracking-tight leading-none ${darkMode ? 'text-sky-400' : 'text-[#2273B6]'}`}>
              Flowlytics
            </h2>
            <p className={`text-xs font-medium mt-1 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
              Smart Project Management &amp; Team Analytics
            </p>
          </div>
        </div>

        {/* العنوان الرئيسي والمميزات */}
        <div className="relative z-10 my-8 lg:my-auto pt-4">
          <h1 className={`text-3xl sm:text-4xl font-extrabold leading-tight tracking-tight ${darkMode ? 'text-white' : 'text-[#152544]'}`}>
            Plan smarter <br />
            Work better <br />
            <span className={darkMode ? 'text-sky-400' : 'text-[#2273B6]'}>Achieve more.</span>
          </h1>

          <p className={`mt-4 text-sm leading-relaxed max-w-md ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
            Flowlytics helps teams manage projects, track progress, and make data-driven decisions — all in one place.
          </p>

          {/* أيقونات المميزات الأربعة */}
          <div className="grid grid-cols-4 gap-3 sm:gap-5 mt-8 max-w-md">
            <FeatureBadge
              darkMode={darkMode}
              label="Project Management"
              icon={
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                </svg>
              }
            />
            <FeatureBadge
              darkMode={darkMode}
              label="Team Collaboration"
              icon={
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              }
            />
            <FeatureBadge
              darkMode={darkMode}
              label="Advanced Analytics"
              icon={
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              }
            />
            <FeatureBadge
              darkMode={darkMode}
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
        <p className={`relative z-10 text-xs font-medium ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
          © 2026 Flowlytics. All rights reserved.
        </p>
      </div>

      {/* ================= القسم الأيمن ================= */}
      <div
        className={`w-full lg:w-1/2 relative flex flex-col justify-center items-center p-6 sm:p-10 lg:p-12 transition-colors duration-300 ${
          darkMode ? 'bg-slate-950' : 'bg-white'
        }`}
      >
        {/* الدوائر الزرقاء في زوايا القسم الأيمن */}
        <div
          className={`pointer-events-none hidden sm:block absolute -top-16 -right-16 w-44 h-44 rounded-full ${
            darkMode ? 'bg-sky-500/15' : 'bg-[#99C5E4]/80'
          }`}
        />
        <div
          className={`pointer-events-none hidden sm:block absolute -bottom-20 -right-12 w-52 h-52 rounded-full ${
            darkMode ? 'bg-sky-500/15' : 'bg-[#99C5E4]/80'
          }`}
        />

        <div className="w-full max-w-md relative z-10">
          {/* ترويسة الفورم */}
          <div className="mb-6">
            <h2 className={`text-2xl sm:text-3xl font-extrabold tracking-tight flex items-center gap-2 ${darkMode ? 'text-white' : 'text-[#152544]'}`}>
              {isLogin ? (
                <>
                  Welcome back! <span className="text-2xl">👋</span>
                </>
              ) : (
                'Create your account'
              )}
            </h2>
            <p className={`text-sm mt-1 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
              {isLogin ? (
                <>
                  Log in to your <span className={`font-semibold ${darkMode ? 'text-sky-400' : 'text-[#2273B6]'}`}>Flowlytics</span> account and continue managing your projects.
                </>
              ) : (
                <>
                  Start managing your projects with <span className={`font-semibold ${darkMode ? 'text-sky-400' : 'text-[#2273B6]'}`}>Flowlytics</span> in minutes.
                </>
              )}
            </p>
          </div>

          {/* كارت الفورم */}
          <form
            onSubmit={handleSubmit}
            className={`border rounded-2xl p-6 sm:p-7 space-y-4 transition-colors ${
              darkMode
                ? 'bg-slate-900 border-slate-800 shadow-none'
                : 'bg-white border-slate-100 shadow-lg shadow-slate-200/50'
            }`}
          >
            {/* حقل الاسم الكامل (Sign Up فقط) */}
            {!isLogin && (
              <div>
                <label className={`block text-xs font-semibold mb-1.5 ${darkMode ? 'text-slate-200' : 'text-[#152544]'}`}>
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
                    required
                    placeholder="Your full name"
                    className={`w-full pl-10 pr-4 py-2.5 text-sm rounded-lg border focus:outline-none focus:ring-2 transition-all ${
                      darkMode
                        ? 'border-slate-700 bg-slate-950/60 text-white placeholder:text-slate-500 focus:border-sky-400 focus:ring-sky-400/20'
                        : 'border-slate-200 bg-slate-50/50 text-[#152544] placeholder:text-slate-400 focus:border-[#2273B6] focus:ring-[#2273B6]/15'
                    }`}
                  />
                </div>
              </div>
            )}

            {/* حقل الإيميل */}
            <div>
              <label className={`block text-xs font-semibold mb-1.5 ${darkMode ? 'text-slate-200' : 'text-[#152544]'}`}>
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
                  required
                  placeholder="you@example.com"
                  className={`w-full pl-10 pr-4 py-2.5 text-sm rounded-lg border focus:outline-none focus:ring-2 transition-all ${
                    darkMode
                      ? 'border-slate-700 bg-slate-950/60 text-white placeholder:text-slate-500 focus:border-sky-400 focus:ring-sky-400/20'
                      : 'border-slate-200 bg-slate-50/50 text-[#152544] placeholder:text-slate-400 focus:border-[#2273B6] focus:ring-[#2273B6]/15'
                  }`}
                />
              </div>
            </div>

            {/* حقول الباسورد */}
            {isLogin ? (
              <div>
                <label className={`block text-xs font-semibold mb-1.5 ${darkMode ? 'text-slate-200' : 'text-[#152544]'}`}>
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
                    required
                    placeholder="Enter your password"
                    className={`w-full pl-10 pr-10 py-2.5 text-sm rounded-lg border focus:outline-none focus:ring-2 transition-all ${
                      darkMode
                        ? 'border-slate-700 bg-slate-950/60 text-white placeholder:text-slate-500 focus:border-sky-400 focus:ring-sky-400/20'
                        : 'border-slate-200 bg-slate-50/50 text-[#152544] placeholder:text-slate-400 focus:border-[#2273B6] focus:ring-[#2273B6]/15'
                    }`}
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
                    <label className={`block text-xs font-semibold mb-1.5 ${darkMode ? 'text-slate-200' : 'text-[#152544]'}`}>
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
                        required
                        placeholder="Create password"
                        className={`w-full pl-9 pr-8 py-2 text-xs rounded-lg border focus:outline-none transition-all ${
                          darkMode
                            ? 'border-slate-700 bg-slate-950/60 text-white placeholder:text-slate-500 focus:border-sky-400'
                            : 'border-slate-200 bg-slate-50/50 text-[#152544] placeholder:text-slate-400 focus:border-[#2273B6]'
                        }`}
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
                    <label className={`block text-xs font-semibold mb-1.5 ${darkMode ? 'text-slate-200' : 'text-[#152544]'}`}>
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
                        required
                        placeholder="Repeat password"
                        className={`w-full pl-9 pr-8 py-2 text-xs rounded-lg border focus:outline-none transition-all ${
                          darkMode
                            ? 'border-slate-700 bg-slate-950/60 text-white placeholder:text-slate-500 focus:border-sky-400'
                            : 'border-slate-200 bg-slate-50/50 text-[#152544] placeholder:text-slate-400 focus:border-[#2273B6]'
                        }`}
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
                  Use at least 8 characters, including numbers and symbols.
                </p>
              </div>
            )}

            {/* اختيار نوع الحساب */}
            <div>
              <label className={`block text-xs font-semibold mb-2 ${darkMode ? 'text-slate-200' : 'text-[#152544]'}`}>
                Account Type
              </label>
              <div className="grid grid-cols-3 gap-2.5">
                <AccountTypeCard
                  darkMode={darkMode}
                  selected={accountType === 'owner'}
                  onClick={() => setAccountType('owner')}
                  title="Company Owner"
                  desc="Full access to manage projects, team and settings."
                  icon={
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  }
                />
                <AccountTypeCard
                  darkMode={darkMode}
                  selected={accountType === 'member'}
                  onClick={() => setAccountType('member')}
                  title="Team Member"
                  desc="Access to assigned projects and tasks."
                  icon={
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                    </svg>
                  }
                />
                <AccountTypeCard
                  darkMode={darkMode}
                  selected={accountType === 'client'}
                  onClick={() => setAccountType('client')}
                  title="Client"
                  desc="Track your projects and communicate with the team."
                  icon={
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  }
                />
              </div>
            </div>

            {/* Remember me / Terms */}
            {isLogin ? (
              <div className="flex items-center justify-between text-xs pt-0.5">
                <label className={`flex items-center gap-2 cursor-pointer ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                  <input
                    type="checkbox"
                    defaultChecked
                    className="w-3.5 h-3.5 rounded accent-[#2273B6] cursor-pointer"
                  />
                  Remember me
                </label>
                <a href="#forgot" className={`font-semibold hover:underline ${darkMode ? 'text-sky-400' : 'text-[#2273B6]'}`}>
                  Forgot password?
                </a>
              </div>
            ) : (
              <label className={`flex items-center gap-2 cursor-pointer text-xs pt-0.5 ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                <input
                  type="checkbox"
                  required
                  defaultChecked
                  className="w-3.5 h-3.5 rounded accent-[#2273B6] cursor-pointer"
                />
                <span>
                  I agree to the{' '}
                  <a href="#terms" className={`font-semibold hover:underline ${darkMode ? 'text-sky-400' : 'text-[#2273B6]'}`}>
                    Terms of Service
                  </a>{' '}
                  and{' '}
                  <a href="#privacy" className={`font-semibold hover:underline ${darkMode ? 'text-sky-400' : 'text-[#2273B6]'}`}>
                    Privacy Policy
                  </a>
                </span>
              </label>
            )}

            {/* زرار الإرسال */}
            <button
              type="submit"
              className="w-full py-2.5 px-4 bg-[#2273B6] hover:bg-[#1B5E96] active:scale-99 text-white font-semibold text-sm rounded-lg shadow-sm transition-all cursor-pointer"
            >
              {isLogin ? 'Login' : 'Create Account'}
            </button>

            {/* الفاصل OR */}
            <div className="relative flex items-center justify-center py-1">
              <div className={`border-t w-full ${darkMode ? 'border-slate-800' : 'border-slate-200'}`} />
              <span className={`px-3 text-xs font-medium text-slate-400 uppercase ${darkMode ? 'bg-slate-900' : 'bg-white'}`}>
                or
              </span>
              <div className={`border-t w-full ${darkMode ? 'border-slate-800' : 'border-slate-200'}`} />
            </div>

            {/* أزرار السوشيال ميديا */}
            <div className="grid grid-cols-3 gap-2.5">
              <SocialButton darkMode={darkMode} label="Google">
                <svg className="w-4 h-4" viewBox="0 0 24 24">
                  <path fill="#EA4335" d="M12 5c1.6 0 3 .6 4.1 1.6l3.1-3.1C17.3 1.7 14.8 1 12 1 7.4 1 3.5 3.6 1.6 7.4l3.7 2.8C6.2 7.2 8.9 5 12 5z" />
                  <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.6l3.7 2.9c2.2-2 3.7-5 3.7-8.7z" />
                  <path fill="#FBBC05" d="M5.3 14.8c-.2-.8-.4-1.6-.4-2.5s.2-1.7.4-2.5L1.6 7C.6 9 0 11.2 0 13.5s.6 4.5 1.6 6.5l3.7-2.8z" />
                  <path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3.1 0-5.8-2.1-6.7-5l-3.7 2.8C3.5 21.1 7.4 24 12 24z" />
                </svg>
              </SocialButton>

              <SocialButton darkMode={darkMode} label="Apple">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
                </svg>
              </SocialButton>

              <SocialButton darkMode={darkMode} label="Microsoft">
                <svg className="w-4 h-4" viewBox="0 0 24 24">
                  <path fill="#F25022" d="M2 2h9.5v9.5H2z" />
                  <path fill="#7FBA00" d="M12.5 2H22v9.5h-9.5z" />
                  <path fill="#00A4EF" d="M2 12.5h9.5V22H2z" />
                  <path fill="#FFB900" d="M12.5 12.5H22V22h-9.5z" />
                </svg>
              </SocialButton>
            </div>
          </form>

          {/* رابط التبديل */}
          <p className={`text-center text-xs mt-5 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
            {isLogin ? "Don't have an account? " : 'Already have an account? '}
            <button
              type="button"
              onClick={() => setIsLogin(!isLogin)}
              className={`font-bold hover:underline cursor-pointer ${darkMode ? 'text-sky-400' : 'text-[#2273B6]'}`}
            >
              {isLogin ? 'Sign Up' : 'Login'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}

/* ================= مكونات فرعية ================= */

function FeatureBadge({ icon, label, darkMode }) {
  return (
    <div className="flex flex-col items-start gap-2">
      <div
        className={`w-11 h-11 rounded-xl flex items-center justify-center shadow-xs ${
          darkMode ? 'bg-slate-800 text-sky-400' : 'bg-[#99C5E4] text-[#152544]'
        }`}
      >
        {icon}
      </div>
      <span className={`text-xs font-semibold leading-tight ${darkMode ? 'text-slate-300' : 'text-[#152544]'}`}>
        {label}
      </span>
    </div>
  );
}

function AccountTypeCard({ selected, onClick, title, desc, icon, darkMode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`text-center p-2.5 rounded-xl border transition-all cursor-pointer flex flex-col items-center justify-start ${
        selected
          ? darkMode
            ? 'bg-sky-500/20 border-sky-400'
            : 'bg-[#E8F3FB] border-[#2273B6] shadow-xs'
          : darkMode
          ? 'bg-slate-950/50 border-slate-800 hover:border-slate-700'
          : 'bg-white border-slate-200 hover:border-slate-300'
      }`}
    >
      <div
        className={`mb-1.5 ${
          selected
            ? darkMode
              ? 'text-sky-400'
              : 'text-[#2273B6]'
            : darkMode
            ? 'text-slate-300'
            : 'text-[#152544]'
        }`}
      >
        {icon}
      </div>
      <h4
        className={`text-xs font-bold leading-tight ${
          selected
            ? darkMode
              ? 'text-sky-400'
              : 'text-[#2273B6]'
            : darkMode
            ? 'text-slate-200'
            : 'text-[#152544]'
        }`}
      >
        {title}
      </h4>
      <p className={`text-[10px] leading-snug mt-1 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
        {desc}
      </p>
    </button>
  );
}

function SocialButton({ children, label, darkMode }) {
  return (
    <button
      type="button"
      className={`flex items-center justify-center gap-2 py-2 px-3 rounded-lg border text-xs font-semibold transition-colors cursor-pointer ${
        darkMode
          ? 'border-slate-700 bg-slate-950/70 hover:bg-slate-800 text-slate-200'
          : 'border-slate-200 bg-white hover:bg-slate-50 text-[#152544]'
      }`}
    >
      {children}
      <span>{label}</span>
    </button>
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