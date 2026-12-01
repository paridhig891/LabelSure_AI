import React from 'react';
import { 
  LayoutDashboard, 
  ScanLine, 
  History, 
  Scale, 
  FileText, 
  Settings, 
  ShieldAlert, 
  X,
  Apple,
  HeartPulse,
  BookOpen,
  Sparkles,
  Calculator,
  Bot,
  UserCheck
} from 'lucide-react';
import { UserRole } from '../types';
import { useAuth } from '../context/AuthContext';

interface SidebarProps {
  activeView: string;
  onNavigate: (view: string) => void;
  currentRole: UserRole;
  pendingReviewsCount: number;
  isMobileOpen?: boolean;
  onCloseMobile?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeView,
  onNavigate,
  currentRole,
  pendingReviewsCount,
  isMobileOpen = false,
  onCloseMobile
}) => {
  const { user } = useAuth();
  // Officer Navigation
  const officerSections = [
    {
      title: 'SURVEILLANCE OPERATIONS',
      items: [
        {
          id: 'dashboard',
          label: 'Dashboard',
          icon: LayoutDashboard
        },
        {
          id: 'new-inspection',
          label: 'Start New Inspection',
          icon: ScanLine,
          isPrimary: true
        },
        {
          id: 'history',
          label: 'Inspection History',
          icon: History,
          badge: pendingReviewsCount > 0 ? `${pendingReviewsCount} Review` : undefined,
          badgeColor: 'bg-amber-100 text-amber-800 border-amber-300'
        }
      ]
    },
    {
      title: 'RECORDS & REGULATORY',
      items: [
        {
          id: 'reports',
          label: 'Inspection Reports',
          icon: FileText
        },
        {
          id: 'rules',
          label: 'Compliance Rules',
          icon: Scale,
          badge: 'v2026.1',
          badgeColor: 'bg-blue-100 text-blue-800 border-blue-200'
        }
      ]
    },
    {
      title: 'SYSTEM & PROFILE',
      items: [
        {
          id: 'settings',
          label: 'Settings & Officer Profile',
          icon: Settings
        }
      ]
    }
  ];

  // Citizen / User Navigation (Includes all requested consumer features)
  const userSections = [
    {
      title: 'PRODUCT VERIFICATION',
      items: [
        {
          id: 'user-scan',
          label: 'Product Scanner & Report',
          icon: ScanLine,
          isPrimary: true
        }
      ]
    },
    {
      title: 'DIETARY & HEALTH INTELLIGENCE',
      items: [
        {
          id: 'user-dietary',
          label: 'Dietary Preference Filter',
          icon: Apple,
          badge: 'Filter Active',
          badgeColor: 'bg-emerald-950 text-emerald-300 border-emerald-800'
        },
        {
          id: 'user-health',
          label: 'Health & Nutrition Warnings',
          icon: HeartPulse,
          badge: 'Alerts',
          badgeColor: 'bg-rose-950 text-rose-300 border-rose-800'
        },
        {
          id: 'user-ingredients',
          label: 'Ingredient Explainer',
          icon: BookOpen
        },
        {
          id: 'user-recommendations',
          label: 'Personalized Alternatives',
          icon: Sparkles
        }
      ]
    },
    {
      title: 'TRACKING & AI ASSISTANT',
      items: [
        {
          id: 'user-tracker',
          label: 'Nutrition Intake Tracker',
          icon: Calculator,
          badge: 'Daily Log',
          badgeColor: 'bg-indigo-950 text-indigo-300 border-indigo-800'
        },
        {
          id: 'user-assistant',
          label: 'AI Food Assistant',
          icon: Bot,
          badge: 'AI Active',
          badgeColor: 'bg-purple-950 text-purple-300 border-purple-800'
        }
      ]
    },
    {
      title: 'PREFERENCES',
      items: [
        {
          id: 'settings',
          label: 'Profile & Dietary Settings',
          icon: Settings
        }
      ]
    }
  ];

  const navSections = currentRole === 'inspector' ? officerSections : userSections;

  const sidebarContent = (
    <div className="flex flex-col justify-between h-full p-4 space-y-5 overflow-y-auto">
      {/* Top Officer / User Status Card */}
      <div className="space-y-4">
        {/* Mobile Header with close button */}
        <div className="flex items-center justify-between lg:hidden border-b border-slate-800 pb-3">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-300">
            Navigation Menu
          </span>
          <button
            onClick={onCloseMobile}
            className="p-1 rounded text-slate-400 hover:text-white hover:bg-slate-800"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Role Status Card */}
        {currentRole === 'inspector' ? (
          <div className="bg-slate-800/90 rounded-lg p-3 border border-slate-700/80 shadow-xs">
            <div className="flex items-center space-x-2">
              <span className="h-2 w-2 rounded-full bg-blue-400"></span>
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-300">
                Legal Metrology Officer
              </span>
            </div>
            <p className="text-xs font-semibold text-white mt-1 truncate">
              {user?.jurisdiction || 'Legal Metrology Division'}
            </p>
            <div className="flex items-center justify-between text-[10px] text-slate-400 mt-2 pt-2 border-t border-slate-700">
              <span>Standard: PCR 2011</span>
              <span className="text-emerald-400 font-medium">Sec. 36 Active</span>
            </div>
          </div>
        ) : (
          <div className="bg-gradient-to-br from-emerald-950/70 to-slate-900 rounded-lg p-3 border border-emerald-800/60 shadow-xs">
            <div className="flex items-center space-x-2">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-300">
                Citizen Food Portal
              </span>
            </div>
            <p className="text-xs font-semibold text-white mt-1 truncate">
              {user?.name || 'Consumer'} (Consumer)
            </p>
            <div className="flex items-center justify-between text-[10px] text-emerald-400/80 mt-2 pt-2 border-t border-emerald-900/60">
              <span className="truncate max-w-[115px] capitalize">
                Diet: {user?.dietaryPreferences?.[0] || 'Standard'}
              </span>
              <span className="text-emerald-300 font-medium">Tracker Live</span>
            </div>
          </div>
        )}

        {/* Primary Action Button */}
        <div>
          <button
            type="button"
            onClick={() => {
              onNavigate(currentRole === 'inspector' ? 'new-inspection' : 'user-scan');
              if (onCloseMobile) onCloseMobile();
            }}
            className={`w-full flex items-center justify-center space-x-2 text-white font-semibold py-2.5 px-4 rounded-lg shadow-md transition border group cursor-pointer ${
              currentRole === 'inspector'
                ? 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 border-blue-400/30 shadow-blue-600/30'
                : 'bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 border-emerald-400/30 shadow-emerald-600/30'
            }`}
          >
            <ScanLine className="h-4 w-4 group-hover:rotate-12 transition-transform duration-300" />
            <span className="text-xs font-bold">
              {currentRole === 'inspector' ? 'New Package Scan' : 'Scan Food Product'}
            </span>
          </button>
        </div>

        {/* Grouped Navigation Links */}
        <div className="space-y-4">
          {navSections.map((sec, idx) => (
            <div key={idx} className="space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 px-3">
                {sec.title}
              </span>

              <div className="space-y-0.5 pt-1">
                {sec.items.map((item: any) => {
                  const Icon = item.icon;
                  const isActive = activeView === item.id;
                  const isUserTheme = currentRole === 'user';

                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        onNavigate(item.id);
                        if (onCloseMobile) onCloseMobile();
                      }}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium transition cursor-pointer ${
                        isActive
                          ? isUserTheme
                            ? 'bg-emerald-600/20 text-emerald-400 border border-emerald-500/30 font-semibold'
                            : 'bg-blue-600/20 text-blue-400 border border-blue-500/30 font-semibold'
                          : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
                      }`}
                    >
                      <div className="flex items-center space-x-2.5">
                        <Icon className={`h-4 w-4 ${
                          isActive 
                            ? isUserTheme ? 'text-emerald-400' : 'text-blue-400' 
                            : 'text-slate-400'
                        }`} />
                        <span>{item.label}</span>
                      </div>

                      {item.badge && (
                        <span className={`text-[10px] px-1.5 py-0.5 rounded-full border font-mono font-medium ${item.badgeColor}`}>
                          {item.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Legal / Health Disclaimer */}
      <div className="pt-3 border-t border-slate-800 space-y-2">
        <div className="bg-slate-950/60 rounded-lg p-2.5 border border-slate-800 text-[10px] text-slate-400 space-y-1">
          <div className="flex items-center space-x-1.5 text-slate-300 font-bold">
            <ShieldAlert className="h-3.5 w-3.5 text-amber-400" />
            <span>{currentRole === 'inspector' ? 'Statutory Screening' : 'Nutritional Guidance'}</span>
          </div>
          <p className="leading-relaxed text-slate-400 text-[10px]">
            {currentRole === 'inspector'
              ? 'Preliminary screening under Legal Metrology Act, 2009. Official compounding requires officer sign-off.'
              : 'Nutritional analysis is for informational awareness. Always refer to physical packaging and certified medical advice.'}
          </p>
        </div>

        <div className="flex items-center justify-between text-[10px] text-slate-500 px-1">
          <span>{currentRole === 'inspector' ? 'Surveillance Engine' : 'Citizen Health Portal'}</span>
          <span className="font-mono">v2026.1 Active</span>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar (lg and up) */}
      <aside className="w-64 bg-slate-900 border-r border-slate-800 hidden lg:flex flex-col shrink-0 select-none min-h-[calc(100vh-4rem)]">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer (screens < lg) */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          {/* Backdrop */}
          <div 
            onClick={onCloseMobile}
            className="fixed inset-0 bg-slate-950/80 backdrop-blur-xs transition-opacity"
          />

          {/* Drawer Body */}
          <div className="relative w-72 max-w-[85vw] bg-slate-900 h-full border-r border-slate-800 z-10 shadow-2xl">
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  );
};
