import React, { useState, useEffect, useRef } from 'react';
import { 
  ShieldCheck, 
  Clock, 
  CheckCircle2, 
  AlertTriangle, 
  Sparkles,
  Menu,
  X,
  User,
  LogOut,
  Settings,
  Scale,
  ChevronDown,
  Building2,
  Apple,
  ArrowLeftRight
} from 'lucide-react';
import { InspectionRecord } from '../types';
import { useAuth } from '../context/AuthContext';

interface NavbarProps {
  onLaunchDemoScenario: (scenario: 'compliant' | 'violations' | 'review') => void;
  onNavigate: (view: string) => void;
  selectedInspection?: InspectionRecord | null;
  isMobileSidebarOpen?: boolean;
  onToggleMobileSidebar?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onLaunchDemoScenario,
  onNavigate,
  selectedInspection,
  isMobileSidebarOpen = false,
  onToggleMobileSidebar
}) => {
  const { user, logout, switchRole } = useAuth();
  const [timeString, setTimeString] = useState('');
  const [showDemoMenu, setShowDemoMenu] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const profileRef = useRef<HTMLDivElement>(null);
  const demoRef = useRef<HTMLDivElement>(null);

  // Close menus when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setShowProfileMenu(false);
      }
      if (demoRef.current && !demoRef.current.contains(event.target as Node)) {
        setShowDemoMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Live IST Clock
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeString(
        now.toLocaleTimeString('en-IN', {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true,
          timeZone: 'Asia/Kolkata'
        }) + ' IST'
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const getInitials = (name?: string) => {
    if (!name) return 'LM';
    return name
      .split(' ')
      .map((part) => part[0])
      .join('')
      .toUpperCase()
      .substring(0, 2);
  };

  const isOfficer = user?.role === 'inspector';

  return (
    <header className="bg-slate-900 text-white border-b border-slate-800 sticky top-0 z-40 select-none shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Left: Mobile Toggle & Brand */}
          <div className="flex items-center space-x-3">
            {/* Mobile Hamburger Button */}
            <button
              onClick={onToggleMobileSidebar}
              className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
              title="Toggle Navigation Menu"
            >
              {isMobileSidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>

            {/* Brand Logo & Name */}
            <div 
              onClick={() => onNavigate(isOfficer ? 'dashboard' : 'user-scan')}
              className="flex items-center space-x-3 cursor-pointer group"
            >
              <div className={`h-9 w-9 rounded-lg flex items-center justify-center shadow-lg transition ${
                isOfficer 
                  ? 'bg-blue-600 shadow-blue-500/20 group-hover:bg-blue-500' 
                  : 'bg-emerald-600 shadow-emerald-500/20 group-hover:bg-emerald-500'
              }`}>
                {isOfficer ? (
                  <ShieldCheck className="h-5 w-5 text-white" />
                ) : (
                  <Apple className="h-5 w-5 text-white" />
                )}
              </div>
              <div className="hidden sm:block">
                <div className="flex items-center space-x-1.5">
                  <span className="font-extrabold text-base tracking-tight text-white font-sans">
                    LabelSure<span className={isOfficer ? 'text-blue-400' : 'text-emerald-400'}>AI</span>
                  </span>
                  <span className={`text-[9px] px-1.5 py-0.2 rounded-full font-mono uppercase font-bold tracking-wider ${
                    isOfficer
                      ? 'bg-blue-950 text-blue-300 border border-blue-800/80'
                      : 'bg-emerald-950 text-emerald-300 border border-emerald-800/80'
                  }`}>
                    {isOfficer ? 'Officer Portal' : 'Citizen Health Portal'}
                  </span>
                </div>
                <p className="text-[10px] text-slate-400 leading-tight">
                  {isOfficer 
                    ? 'National Legal Metrology Surveillance System' 
                    : 'Smart Packaged Food Nutrition & Safety Guide'}
                </p>
              </div>
            </div>
          </div>

          {/* Center-Right Controls */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            
            {/* Role Switcher Pill in Navbar */}
            <button
              onClick={() => {
                const nextRole = isOfficer ? 'user' : 'inspector';
                switchRole(nextRole);
                onNavigate(nextRole === 'inspector' ? 'dashboard' : 'user-scan');
              }}
              className={`flex items-center space-x-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg border transition cursor-pointer shadow-xs ${
                isOfficer
                  ? 'bg-emerald-950/80 hover:bg-emerald-900/90 text-emerald-300 border-emerald-700/60'
                  : 'bg-blue-950/80 hover:bg-blue-900/90 text-blue-300 border-blue-700/60'
              }`}
              title="Switch portal perspective"
            >
              <ArrowLeftRight className="h-3.5 w-3.5" />
              <span className="hidden md:inline">
                {isOfficer ? 'Switch to Citizen Portal' : 'Switch to Officer Portal'}
              </span>
              <span className="md:hidden">
                {isOfficer ? 'Citizen' : 'Officer'}
              </span>
            </button>

            {/* Quick Demo Scenarios Dropdown */}
            <div className="relative" ref={demoRef}>
              <button
                onClick={() => setShowDemoMenu(!showDemoMenu)}
                className="hidden sm:flex items-center space-x-1.5 text-xs font-medium text-slate-300 bg-slate-800 hover:bg-slate-700 hover:text-white px-2.5 py-1.5 rounded-lg border border-slate-700 transition cursor-pointer"
                title="Load Standard Pre-Evaluated Demo Packages"
              >
                <Sparkles className="h-3.5 w-3.5 text-amber-400" />
                <span>Demo Labels</span>
                <ChevronDown className="h-3 w-3 text-slate-400" />
              </button>

              {showDemoMenu && (
                <div className="absolute right-0 mt-2 w-64 bg-slate-900 border border-slate-700 rounded-xl shadow-xl py-1.5 z-50 animate-in fade-in zoom-in-95 duration-100">
                  <div className="px-3 py-1.5 border-b border-slate-800 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Pre-Evaluated Packages
                  </div>
                  <button
                    onClick={() => {
                      onLaunchDemoScenario('compliant');
                      setShowDemoMenu(false);
                    }}
                    className="w-full text-left px-3 py-2 text-xs text-slate-200 hover:bg-slate-800 flex items-center space-x-2 transition cursor-pointer"
                  >
                    <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                    <div>
                      <p className="font-semibold text-white">Compliant Biscuit</p>
                      <p className="text-[10px] text-slate-400">Rule 6 fully verified (100% Score)</p>
                    </div>
                  </button>

                  <button
                    onClick={() => {
                      onLaunchDemoScenario('violations');
                      setShowDemoMenu(false);
                    }}
                    className="w-full text-left px-3 py-2 text-xs text-slate-200 hover:bg-slate-800 flex items-center space-x-2 transition cursor-pointer"
                  >
                    <AlertTriangle className="h-4 w-4 text-rose-400 shrink-0" />
                    <div>
                      <p className="font-semibold text-white">Violations Detected</p>
                      <p className="text-[10px] text-slate-400">Underweight, missing tax clause</p>
                    </div>
                  </button>
                </div>
              )}
            </div>

            {/* Time Stamp Clock */}
            <div className="hidden xl:flex items-center space-x-1.5 text-slate-400 text-xs font-mono bg-slate-950/60 px-2.5 py-1 rounded-md border border-slate-800">
              <Clock className="h-3.5 w-3.5 text-slate-500" />
              <span>{timeString}</span>
            </div>

            {/* User Profile & Account Menu */}
            <div className="relative" ref={profileRef}>
              <button
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                className="flex items-center space-x-2 pl-2 border-l border-slate-800 hover:bg-slate-800/80 p-1.5 rounded-lg transition cursor-pointer text-left"
                title="Account Menu"
              >
                <div className={`h-8 w-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 border ${
                  isOfficer 
                    ? 'bg-blue-950 text-blue-300 border-blue-500/40' 
                    : 'bg-emerald-950 text-emerald-300 border-emerald-500/40'
                }`}>
                  {getInitials(user?.name)}
                </div>
                <div className="hidden lg:block text-left">
                  <div className="flex items-center space-x-1.5">
                    <p className="text-xs font-semibold text-slate-200 leading-none">
                      {user?.name || (isOfficer ? 'Authorized Officer' : 'Consumer')}
                    </p>
                    <ChevronDown className="h-3 w-3 text-slate-400" />
                  </div>
                  <div className="flex items-center space-x-1 mt-0.5">
                    <span className="text-[10px] text-slate-400 font-mono">
                      {user?.badgeNumber || 'CITIZEN'}
                    </span>
                    <span className={`text-[9px] px-1 py-0.1 rounded font-bold uppercase tracking-wider ${
                      isOfficer ? 'bg-blue-900/60 text-blue-300' : 'bg-emerald-900/60 text-emerald-300'
                    }`}>
                      {isOfficer ? 'Officer' : 'Consumer'}
                    </span>
                  </div>
                </div>
              </button>

              {/* User Dropdown */}
              {showProfileMenu && (
                <div className="absolute right-0 mt-2 w-72 bg-white text-slate-800 rounded-xl shadow-2xl border border-slate-200 py-2 z-50 animate-in fade-in zoom-in-95 duration-100">
                  <div className="px-4 py-3 border-b border-slate-100 bg-slate-50/80">
                    <div className="flex items-center space-x-3">
                      <div className={`h-10 w-10 rounded-full flex items-center justify-center text-sm font-bold text-white shrink-0 ${
                        isOfficer ? 'bg-blue-600' : 'bg-emerald-600'
                      }`}>
                        {getInitials(user?.name)}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-bold text-slate-900 truncate">
                          {user?.name}
                        </p>
                        <p className="text-[11px] text-slate-500 truncate">
                          {user?.email || 'user@example.com'}
                        </p>
                        <div className="flex items-center space-x-1 mt-1">
                          <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded ${
                            isOfficer ? 'bg-blue-100 text-blue-800' : 'bg-emerald-100 text-emerald-800'
                          }`}>
                            {user?.designation || (isOfficer ? 'Legal Metrology Officer' : 'Citizen Consumer')}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="mt-2.5 pt-2 border-t border-slate-200/60 text-[10px] text-slate-600 space-y-0.5">
                      <p className="flex items-center space-x-1">
                        <Building2 className="h-3 w-3 text-slate-400 shrink-0" />
                        <span className="truncate">{user?.jurisdiction || 'Regional Enforcement Zone'}</span>
                      </p>
                      <p className="font-mono text-slate-500 pl-4">
                        ID: {user?.badgeNumber}
                      </p>
                    </div>
                  </div>

                  {/* Navigation Links */}
                  <div className="py-1">
                    <button
                      onClick={() => {
                        onNavigate('settings');
                        setShowProfileMenu(false);
                      }}
                      className="w-full text-left px-4 py-2 hover:bg-slate-50 flex items-center space-x-2 text-xs font-medium text-slate-700 hover:text-slate-900 transition cursor-pointer"
                    >
                      <User className="h-3.5 w-3.5 text-slate-500" />
                      <span>{isOfficer ? 'Officer Profile & Jurisdiction' : 'Profile & Dietary Preferences'}</span>
                    </button>

                    {isOfficer && (
                      <button
                        onClick={() => {
                          onNavigate('rules');
                          setShowProfileMenu(false);
                        }}
                        className="w-full text-left px-4 py-2 hover:bg-slate-50 flex items-center space-x-2 text-xs font-medium text-slate-700 hover:text-slate-900 transition cursor-pointer"
                      >
                        <Scale className="h-3.5 w-3.5 text-slate-500" />
                        <span>Legal Metrology Rule Engine (PCR 2011)</span>
                      </button>
                    )}
                  </div>

                  {/* Sign Out Button */}
                  <div className="border-t border-slate-100 pt-1">
                    <button
                      onClick={() => {
                        setShowProfileMenu(false);
                        logout();
                      }}
                      className="w-full text-left px-4 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50 flex items-center space-x-2 transition cursor-pointer"
                    >
                      <LogOut className="h-3.5 w-3.5 text-rose-600" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

          </div>

        </div>
      </div>
    </header>
  );
};
