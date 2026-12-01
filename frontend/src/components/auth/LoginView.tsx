import React, { useState } from 'react';
import {
  ShieldCheck,
  ArrowRight,
  Lock,
  User as UserIcon,
  CheckCircle2,
  Scale,
  FileCheck2,
  AlertCircle,
  Apple,
  HeartPulse,
  Bot
} from 'lucide-react';
import { useAuth, SEEDED_INSPECTOR_HINT, SEEDED_USER_HINT } from '../../context/AuthContext';

interface LoginViewProps {
  onLaunchDemoScenario: (scenario: 'compliant' | 'violations' | 'review') => void;
}

export const LoginView: React.FC<LoginViewProps> = ({
  onLaunchDemoScenario
}) => {
  const { login, register } = useAuth();
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [activeTab, setActiveTab] = useState<'inspector' | 'user'>('inspector');
  const [fullName, setFullName] = useState('');
  const [badgeNumber, setBadgeNumber] = useState('');
  const [badgeOrEmail, setBadgeOrEmail] = useState(SEEDED_INSPECTOR_HINT.identifier);
  const [password, setPassword] = useState('GovMetrology@2026');
  const [rememberMe, setRememberMe] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleTabChange = (tab: 'inspector' | 'user') => {
    setActiveTab(tab);
    setErrorMessage(null);
    if (authMode === 'login') {
      if (tab === 'inspector') {
        setBadgeOrEmail(SEEDED_INSPECTOR_HINT.identifier);
        setPassword('GovMetrology@2026');
      } else {
        setBadgeOrEmail(SEEDED_USER_HINT.email);
        setPassword('ConsumerHealth@2026');
      }
    } else {
      setBadgeOrEmail('');
      setPassword('');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!badgeOrEmail.trim()) {
      setErrorMessage(activeTab === 'inspector'
        ? 'Please enter your Official Badge Number or Gov Email.'
        : 'Please enter your Email Address.');
      return;
    }

    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      const result = authMode === 'login'
        ? await login(badgeOrEmail, password)
        : await register({
          name: fullName.trim() || badgeOrEmail.split('@')[0],
          email: badgeOrEmail.trim(),
          password,
          role: activeTab,
          badgeNumber: activeTab === 'inspector' ? badgeNumber.trim() : undefined
        });
      if (!result.success) {
        setErrorMessage(result.error || 'Authentication failed. Please verify credentials.');
      }
    } catch (err: any) {
      setErrorMessage(err.message || 'An unexpected authentication error occurred.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleQuickFill = (type: 'inspector' | 'user') => {
    setAuthMode('login');
    handleTabChange(type);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col justify-between select-none">

      {/* Top Gov Header */}
      <header className="border-b border-slate-800/80 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="h-10 w-10 rounded-lg bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-500/20 border border-blue-400/30">
            <ShieldCheck className="h-6 w-6 text-white" />
          </div>
          <div>
            <span className="font-extrabold text-xl tracking-tight text-white font-sans">
              LabelSure<span className="text-blue-400">AI</span>
            </span>
            <p className="text-[11px] text-slate-400">
              National Legal Metrology &amp; Consumer Food Safety Platform • Dept of Consumer Affairs
            </p>
          </div>
        </div>

        <div className="hidden sm:flex items-center space-x-3 text-xs">
          <div className="flex items-center space-x-1.5 text-slate-300 bg-slate-900/80 px-3 py-1.5 rounded-full border border-slate-800">
            <span className="h-2 w-2 rounded-full bg-emerald-400"></span>
            <span>Legal Metrology (Packaged Commodities) Rules, 2011</span>
          </div>
          <div className="flex items-center space-x-1.5 text-emerald-300 bg-emerald-950/40 px-3 py-1.5 rounded-full border border-emerald-800/50">
            <HeartPulse className="h-3.5 w-3.5 text-emerald-400" />
            <span>Smart Consumer Health Portal</span>
          </div>
        </div>
      </header>

      {/* Hero & Login Section */}
      <div className="max-w-6xl mx-auto px-4 py-12 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

        {/* Left Column: Platform Overview (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center space-x-2 bg-blue-900/60 border border-blue-400/30 px-3 py-1 rounded-full text-xs text-blue-300 font-semibold">
            <Scale className="h-3.5 w-3.5 text-blue-400" />
            <span>Dual Platform: Statutory Surveillance + Citizen Food Nutrition Intelligence</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight">
            National Packaged Commodity <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-300 to-emerald-400">Surveillance &amp; Health Portal</span>
          </h1>

          <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
            For <strong>Officers</strong>: Instant detection of mandatory label declarations, MRP, net quantity, and non-compliance penalties under the Legal Metrology Rules, 2011.<br className="hidden sm:block" />
            For <strong>Consumers</strong>: Capture label photos for instant dietary preference analysis, health alerts, plain-language ingredient explanations, nutrition intake tracking, and interactive AI Food guidance.
          </p>

          {/* Citizen & Officer Features Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
            <div className="bg-slate-900/90 border border-slate-800 p-3 rounded-xl text-left">
              <Apple className="h-4 w-4 text-emerald-400 mb-1.5" />
              <p className="text-xs font-bold text-white">Dietary Match</p>
              <p className="text-[10px] text-slate-400">Veg, Vegan, Gluten, Halal, Nut-free</p>
            </div>
            <div className="bg-slate-900/90 border border-slate-800 p-3 rounded-xl text-left">
              <HeartPulse className="h-4 w-4 text-rose-400 mb-1.5" />
              <p className="text-xs font-bold text-white">Health Alerts</p>
              <p className="text-[10px] text-slate-400">High sugar, sodium, &amp; sat fat alerts</p>
            </div>
            <div className="bg-slate-900/90 border border-slate-800 p-3 rounded-xl text-left">
              <FileCheck2 className="h-4 w-4 text-blue-400 mb-1.5" />
              <p className="text-xs font-bold text-white">Ingredient Radar</p>
              <p className="text-[10px] text-slate-400">Plain explanations for INS codes</p>
            </div>
            <div className="bg-slate-900/90 border border-slate-800 p-3 rounded-xl text-left">
              <Bot className="h-4 w-4 text-purple-400 mb-1.5" />
              <p className="text-xs font-bold text-white">AI Assistant</p>
              <p className="text-[10px] text-slate-400">Chat &amp; cumulative nutrition tracker</p>
            </div>
          </div>

          {/* Quick Demo Launchers */}
          <div className="pt-2">
            <p className="text-xs text-slate-400 mb-2 font-semibold">Quick Pipeline Evaluation Scenarios:</p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => onLaunchDemoScenario('compliant')}
                className="bg-emerald-950/60 hover:bg-emerald-900 border border-emerald-700/50 text-emerald-300 text-xs px-3 py-1.5 rounded-lg flex items-center space-x-1.5 transition cursor-pointer"
              >
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                <span>Compliant Biscuit Demo</span>
              </button>
              <button
                type="button"
                onClick={() => onLaunchDemoScenario('violations')}
                className="bg-rose-950/60 hover:bg-rose-900 border border-rose-700/50 text-rose-300 text-xs px-3 py-1.5 rounded-lg flex items-center space-x-1.5 transition cursor-pointer"
              >
                <AlertCircle className="h-3.5 w-3.5 text-rose-400" />
                <span>Violation Detection Demo</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Authentication Card (5 cols) */}
        <div className="lg:col-span-5 bg-slate-900/90 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-2xl backdrop-blur-xs space-y-6">

          {/* Role Selection Tabs */}
          <div>
            <div className="flex rounded-lg bg-slate-950 p-1 border border-slate-800 mb-4">
              <button
                type="button"
                onClick={() => handleTabChange('inspector')}
                className={`flex-1 py-2 text-xs font-bold rounded-md flex items-center justify-center space-x-2 transition cursor-pointer ${activeTab === 'inspector'
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-white'
                  }`}
              >
                <Scale className="h-3.5 w-3.5" />
                <span>Officer Portal</span>
              </button>
              <button
                type="button"
                onClick={() => handleTabChange('user')}
                className={`flex-1 py-2 text-xs font-bold rounded-md flex items-center justify-center space-x-2 transition cursor-pointer ${activeTab === 'user'
                    ? 'bg-emerald-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-white'
                  }`}
              >
                <Apple className="h-3.5 w-3.5" />
                <span>Citizen / User Portal</span>
              </button>
            </div>

            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-white">
                {authMode === 'login'
                  ? (activeTab === 'inspector' ? 'Enforcement Officer Login' : 'Citizen Health & Food Portal')
                  : (activeTab === 'inspector' ? 'Register Officer Account' : 'Create Citizen Account')}
              </h2>
              <button
                type="button"
                onClick={() => {
                  const next = authMode === 'login' ? 'register' : 'login';
                  setAuthMode(next);
                  setErrorMessage(null);
                  if (next === 'register') {
                    setBadgeOrEmail('');
                    setPassword('');
                  } else {
                    handleTabChange(activeTab);
                  }
                }}
                className="text-xs font-semibold text-blue-400 hover:text-blue-300 underline cursor-pointer"
              >
                {authMode === 'login' ? 'Create Account' : 'Back to Sign In'}
              </button>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              {activeTab === 'inspector'
                ? 'Sign in with your official Legal Metrology credentials.'
                : 'Access food label scanning, dietary filters, and nutrition logs.'}
            </p>
          </div>

          {errorMessage && (
            <div className="p-3 bg-rose-950/60 border border-rose-500/50 rounded-lg text-xs text-rose-200 flex items-start space-x-2">
              <AlertCircle className="h-4 w-4 text-rose-400 shrink-0 mt-0.5" />
              <span>{errorMessage}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            {authMode === 'register' && (
              <>
                <div>
                  <label className="font-semibold text-slate-300 block mb-1">Full Name</label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Ananya Verma"
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-white placeholder-slate-500 focus:outline-hidden focus:border-blue-500 transition text-xs"
                    required
                  />
                </div>
                {activeTab === 'inspector' && (
                  <div>
                    <label className="font-semibold text-slate-300 block mb-1">Official Badge Number</label>
                    <input
                      type="text"
                      value={badgeNumber}
                      onChange={(e) => setBadgeNumber(e.target.value)}
                      placeholder="e.g. LMO-DL-204"
                      className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-white placeholder-slate-500 focus:outline-hidden focus:border-blue-500 transition text-xs"
                    />
                  </div>
                )}
              </>
            )}
            <div>
              <label className="font-semibold text-slate-300 block mb-1">
                {activeTab === 'inspector' && authMode === 'login' ? 'Official Badge Number or Gov Email' : 'Email Address'}
              </label>
              <div className="relative">
                <UserIcon className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
                <input
                  type="text"
                  value={badgeOrEmail}
                  onChange={(e) => setBadgeOrEmail(e.target.value)}
                  placeholder={activeTab === 'inspector' ? 'e.g. LMO-MP-412 or rajesh.sharma@metrology.gov.in' : 'e.g. priya.sharma@gmail.com'}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg pl-9 pr-3 py-2 text-white placeholder-slate-500 focus:outline-hidden focus:border-blue-500 transition text-xs"
                  required
                />
              </div>
            </div>

            <div>
              <label className="font-semibold text-slate-300 block mb-1">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg pl-9 pr-3 py-2 text-white placeholder-slate-500 focus:outline-hidden focus:border-blue-500 transition text-xs"
                  required
                />
              </div>
            </div>

            <div className="flex items-center justify-between text-[11px] text-slate-400">
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="rounded border-slate-700 bg-slate-950 text-blue-600 focus:ring-0"
                />
                <span>Remember this terminal</span>
              </label>
              <span className="text-blue-400 hover:underline cursor-pointer">
                Help / Support
              </span>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className={`w-full text-white font-bold py-2.5 px-4 rounded-lg flex items-center justify-center space-x-2 shadow-lg transition cursor-pointer ${activeTab === 'inspector'
                  ? 'bg-blue-600 hover:bg-blue-500 disabled:bg-blue-800 shadow-blue-600/30'
                  : 'bg-emerald-600 hover:bg-emerald-500 disabled:bg-emerald-800 shadow-emerald-600/30'
                }`}
            >
              <span>{isSubmitting ? 'Authenticating...' : (activeTab === 'inspector' ? 'Sign In to Officer Portal' : 'Enter Citizen Portal')}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </form>

          {/* Quick-Fill buttons */}
          <div className="pt-4 border-t border-slate-800 space-y-2.5">
            <div className="flex items-center justify-between text-[11px]">
              <span className="font-semibold text-slate-400">1-Click Quick Access:</span>
              <span className="text-[10px] text-slate-500">Auto-fill &amp; test</span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => handleQuickFill('inspector')}
                className={`p-2 bg-slate-950 hover:bg-slate-800 border rounded-lg text-left transition cursor-pointer ${activeTab === 'inspector' ? 'border-blue-500/80 bg-blue-950/20' : 'border-slate-800'
                  }`}
              >
                <div className="flex items-center space-x-1.5">
                  <span className="h-2 w-2 rounded-full bg-blue-400"></span>
                  <span className="text-xs font-bold text-slate-200">Legal Metrology Officer</span>
                </div>
                <p className="text-[10px] text-slate-400 mt-0.5 truncate">Rajesh Sharma</p>
                <p className="text-[9px] font-mono text-slate-500">{SEEDED_INSPECTOR_HINT.identifier}</p>
              </button>

              <button
                type="button"
                onClick={() => handleQuickFill('user')}
                className={`p-2 bg-slate-950 hover:bg-slate-800 border rounded-lg text-left transition cursor-pointer ${activeTab === 'user' ? 'border-emerald-500/80 bg-emerald-950/20' : 'border-slate-800'
                  }`}
              >
                <div className="flex items-center space-x-1.5">
                  <span className="h-2 w-2 rounded-full bg-emerald-400"></span>
                  <span className="text-xs font-bold text-slate-200">Citizen / Consumer</span>
                </div>
                <p className="text-[10px] text-slate-400 mt-0.5 truncate">Priya Sharma</p>
                <p className="text-[9px] font-mono text-emerald-400">{SEEDED_USER_HINT.email}</p>
              </button>
            </div>
          </div>

          {/* Secure Terminal Disclaimer */}
          <div className="pt-2 text-[10px] text-slate-500 flex items-center justify-between border-t border-slate-800/60">
            <span>Verified AI Platform</span>
            <span>v2026.1 Production</span>
          </div>
        </div>

      </div>

      {/* Bottom Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 px-6 py-4 text-center text-xs text-slate-400 flex flex-col sm:flex-row items-center justify-between">
        <p>
          LabelSure AI • Legal Metrology Surveillance &amp; Consumer Food Intelligence System
        </p>
        <p className="text-[11px] text-slate-400 mt-1 sm:mt-0">
          Compliant with Legal Metrology (Packaged Commodities) Rules, 2011 &amp; Act, 2009
        </p>
      </footer>

    </div>
  );
};
