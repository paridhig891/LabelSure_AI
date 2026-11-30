import React, { useState, useEffect } from 'react';
import { 
  Settings, 
  ShieldCheck, 
  Server, 
  Sliders, 
  User as UserIcon, 
  CheckCircle2, 
  Save,
  QrCode,
  Apple,
  HeartPulse,
  Scale
} from 'lucide-react';
import { COMPLIANCE_RULES_VERSION } from '../../data/complianceRules';
import { PageHeader } from '../common/PageHeader';
import { apiClient } from '../../services/apiClient';
import { useAuth } from '../../context/AuthContext';

export const SettingsView: React.FC = () => {
  const { user, updateUserProfile } = useAuth();
  const isOfficer = user?.role === 'inspector';
  const [activeTab, setActiveTab] = useState<'profile' | 'dietary' | 'system'>(isOfficer ? 'profile' : 'dietary');

  // Officer Profile State
  const [officerName, setOfficerName] = useState(user?.name || 'Rajesh Sharma');
  const [designation, setDesignation] = useState(user?.designation || 'Legal Metrology Officer (Grade-I)');
  const [badgeNumber, setBadgeNumber] = useState(user?.badgeNumber || 'LMO-MP-412');
  const [department, setDepartment] = useState(user?.department || 'Directorate of Legal Metrology');
  const [jurisdiction, setJurisdiction] = useState(user?.jurisdiction || 'Bhopal Central & Industrial Zone');
  const [contactEmail, setContactEmail] = useState(user?.email || 'officer@metrology.gov.in');

  // Consumer Dietary Preferences State
  const [userDietaryPrefs, setUserDietaryPrefs] = useState<string[]>(
    user?.dietaryPreferences || ['vegetarian', 'low-sugar']
  );

  useEffect(() => {
    if (user) {
      setOfficerName(user.name);
      setDesignation(user.designation || (isOfficer ? 'Legal Metrology Officer' : 'Consumer User'));
      setBadgeNumber(user.badgeNumber);
      setDepartment(user.department);
      setJurisdiction(user.jurisdiction);
      setContactEmail(user.email || '');
      if (user.dietaryPreferences) {
        setUserDietaryPrefs(user.dietaryPreferences);
      }
    }
  }, [user, isOfficer]);

  // System Parameters State
  const [ocrConfidenceThreshold, setOcrConfidenceThreshold] = useState<number>(80);
  const [fontHeightToleranceMm, setFontHeightToleranceMm] = useState<number>(0.2);
  const [saveSuccess, setSaveSuccess] = useState<boolean>(false);

  // Backend Connection State
  const [apiBaseUrl, setApiBaseUrl] = useState(apiClient.getBaseUrl());
  const [bearerToken, setBearerToken] = useState(apiClient.getToken() || '');
  const [isCheckingHealth, setIsCheckingHealth] = useState(false);
  const [healthResult, setHealthResult] = useState<{ online: boolean; latencyMs: number } | null>(null);

  const handleTestConnection = async () => {
    setIsCheckingHealth(true);
    apiClient.setBaseUrl(apiBaseUrl);
    apiClient.setToken(bearerToken);
    const res = await apiClient.checkHealth();
    setHealthResult(res);
    setIsCheckingHealth(false);
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateUserProfile({
      name: officerName,
      designation,
      badgeNumber,
      department,
      jurisdiction,
      email: contactEmail,
      dietaryPreferences: userDietaryPrefs
    });
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2500);
  };

  const handleSaveSystem = (e: React.FormEvent) => {
    e.preventDefault();
    apiClient.setBaseUrl(apiBaseUrl);
    apiClient.setToken(bearerToken);
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2500);
  };

  const toggleDietaryPref = (prefKey: string) => {
    setUserDietaryPrefs((prev) => 
      prev.includes(prefKey) ? prev.filter((p) => p !== prefKey) : [...prev, prefKey]
    );
  };

  const dietaryOptions = [
    { key: 'vegetarian', label: 'Vegetarian', desc: 'No animal meat, poultry, or fish' },
    { key: 'vegan', label: '100% Vegan', desc: 'Strictly plant-based; no dairy, eggs, or honey' },
    { key: 'gluten-free', label: 'Gluten-Free', desc: 'Zero wheat, barley, rye, or gluten proteins' },
    { key: 'dairy-free', label: 'Dairy-Free / Lactose-Free', desc: 'No milk, cheese, lactose, or whey solids' },
    { key: 'nut-free', label: 'Nut-Free', desc: 'Alerts for peanuts, tree nuts, and sesame' },
    { key: 'low-sugar', label: 'Low Sugar / Diabetic Aware', desc: 'Flags products with added sugars > 10g/100g' },
    { key: 'low-sodium', label: 'Low Sodium / Heart Healthy', desc: 'Flags products with sodium > 400mg/100g' },
    { key: 'halal', label: 'Halal Certified', desc: 'No alcohol-based extracts or non-halal gelatin' }
  ];

  return (
    <div className="space-y-6 max-w-5xl mx-auto pb-12">
      {/* Page Header */}
      <PageHeader
        category="Account & Platform Settings"
        title={isOfficer ? "Officer Profile & Surveillance Settings" : "User Profile & Health Preferences"}
        subtitle={isOfficer 
          ? "Manage inspecting officer credentials, digital enforcement seals, Legal Metrology thresholds, and AI service bridges."
          : "Personalize your dietary filters, health alerts, daily nutrition goals, and application preferences."}
      />

      {saveSuccess && (
        <div className="p-3 bg-emerald-50 border border-emerald-300 text-emerald-800 rounded-lg text-xs font-bold flex items-center space-x-2 animate-in fade-in">
          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
          <span>Settings saved successfully! Preferences applied across your session.</span>
        </div>
      )}

      {/* Tabs Switcher */}
      <div className="flex items-center space-x-2 bg-slate-100 p-1 rounded-lg border border-slate-200 text-xs font-semibold w-fit">
        {isOfficer ? (
          <button
            onClick={() => setActiveTab('profile')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-md transition cursor-pointer ${
              activeTab === 'profile'
                ? 'bg-white text-blue-700 shadow-xs font-bold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <UserIcon className="h-4 w-4" />
            <span>Officer Identity &amp; Station Profile</span>
          </button>
        ) : (
          <button
            onClick={() => setActiveTab('dietary')}
            className={`flex items-center space-x-2 px-4 py-2 rounded-md transition cursor-pointer ${
              activeTab === 'dietary'
                ? 'bg-white text-emerald-700 shadow-xs font-bold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Apple className="h-4 w-4 text-emerald-600" />
            <span>My Dietary &amp; Nutritional Goals</span>
          </button>
        )}

        <button
          onClick={() => setActiveTab('system')}
          className={`flex items-center space-x-2 px-4 py-2 rounded-md transition cursor-pointer ${
            activeTab === 'system'
              ? 'bg-white text-blue-700 shadow-xs font-bold'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <Sliders className="h-4 w-4" />
          <span>API Connection &amp; AI Engine Settings</span>
        </button>
      </div>

      {/* Tab: Officer Profile */}
      {activeTab === 'profile' && isOfficer && (
        <form onSubmit={handleSaveProfile} className="space-y-6">
          <div className="bg-white rounded-xl shadow-xs border border-slate-200 p-6 space-y-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <h3 className="text-sm font-bold text-slate-900">Authorized Legal Metrology Identity</h3>
                <p className="text-xs text-slate-500">Official credentials stamped onto inspection certificates</p>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-blue-100 text-blue-800">
                  Role: Legal Metrology Officer
                </span>
                <span className="text-xs font-mono font-bold bg-slate-100 text-slate-700 px-2.5 py-1 rounded border border-slate-200">
                  ID: {badgeNumber}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="font-semibold text-slate-700 block mb-1">Full Officer Name</label>
                <input
                  type="text"
                  value={officerName}
                  onChange={(e) => setOfficerName(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-md font-medium text-slate-800 focus:outline-hidden focus:border-blue-500"
                  required
                />
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Official Designation</label>
                <input
                  type="text"
                  value={designation}
                  onChange={(e) => setDesignation(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-md font-medium text-slate-800 focus:outline-hidden focus:border-blue-500"
                  required
                />
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Badge Number / Officer ID</label>
                <input
                  type="text"
                  value={badgeNumber}
                  onChange={(e) => setBadgeNumber(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-md font-mono font-bold text-slate-900 focus:outline-hidden focus:border-blue-500"
                  required
                />
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Government Email</label>
                <input
                  type="email"
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-md text-slate-800 focus:outline-hidden focus:border-blue-500"
                  required
                />
              </div>

              <div className="md:col-span-2">
                <label className="font-semibold text-slate-700 block mb-1">Department / Enforcement Directorate</label>
                <input
                  type="text"
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-md text-slate-800 focus:outline-hidden focus:border-blue-500"
                  required
                />
              </div>

              <div className="md:col-span-2">
                <label className="font-semibold text-slate-700 block mb-1">Assigned Surveillance Jurisdiction</label>
                <input
                  type="text"
                  value={jurisdiction}
                  onChange={(e) => setJurisdiction(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-md text-slate-800 focus:outline-hidden focus:border-blue-500"
                  required
                />
              </div>
            </div>

            {/* Digital Seal Card */}
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg flex items-center justify-between">
              <div className="space-y-0.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Digital Authentication Seal</span>
                <p className="font-mono text-xs font-bold text-slate-900">DIGI-SEAL-LM-{badgeNumber.replace(/[^a-zA-Z0-9]/g, '')}-2026</p>
                <p className="text-[11px] text-slate-500">Certified for Legal Metrology Act, 2009 Section 36 compounding</p>
              </div>
              <div className="h-12 w-12 border border-slate-300 rounded bg-white flex items-center justify-center p-1 shadow-2xs">
                <QrCode className="h-9 w-9 text-slate-800" />
              </div>
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              className="flex items-center space-x-1.5 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg text-xs shadow-sm transition cursor-pointer"
            >
              <Save className="h-4 w-4" />
              <span>Update Officer Profile</span>
            </button>
          </div>
        </form>
      )}

      {/* Tab: Dietary & Health Preferences (For Consumers / Users) */}
      {activeTab === 'dietary' && (
        <form onSubmit={handleSaveProfile} className="space-y-6">
          <div className="bg-white rounded-xl shadow-xs border border-slate-200 p-6 space-y-6">
            <div className="border-b border-slate-100 pb-4">
              <h3 className="text-sm font-bold text-slate-900">Personal Dietary Preferences &amp; Allergies</h3>
              <p className="text-xs text-slate-500">
                Whenever you scan or capture any packaged food product, LabelSure AI evaluates compliance against these active criteria.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {dietaryOptions.map((opt) => {
                const isChecked = userDietaryPrefs.includes(opt.key);
                return (
                  <div
                    key={opt.key}
                    onClick={() => toggleDietaryPref(opt.key)}
                    className={`p-3.5 rounded-xl border transition cursor-pointer flex items-start space-x-3 select-none ${
                      isChecked
                        ? 'bg-emerald-50/70 border-emerald-400 text-emerald-950 shadow-xs'
                        : 'bg-slate-50/70 border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => {}}
                      className="mt-0.5 rounded text-emerald-600 focus:ring-emerald-500 cursor-pointer"
                    />
                    <div>
                      <p className="text-xs font-bold leading-tight">{opt.label}</p>
                      <p className="text-[11px] text-slate-500 mt-0.5">{opt.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="pt-4 border-t border-slate-100 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="font-semibold text-slate-700 block mb-1">User Name</label>
                <input
                  type="text"
                  value={officerName}
                  onChange={(e) => setOfficerName(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-md font-medium text-slate-800 focus:outline-hidden focus:border-emerald-500"
                  required
                />
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">Email for Food Reports &amp; Alerts</label>
                <input
                  type="email"
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-md text-slate-800 focus:outline-hidden focus:border-emerald-500"
                  required
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              className="flex items-center space-x-1.5 px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg text-xs shadow-sm transition cursor-pointer"
            >
              <Save className="h-4 w-4" />
              <span>Save Dietary Profile</span>
            </button>
          </div>
        </form>
      )}

      {/* Tab: System & API Settings */}
      {activeTab === 'system' && (
        <form onSubmit={handleSaveSystem} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Card 1: Perception Sensitivity */}
            <div className="bg-white rounded-xl shadow-xs border border-slate-200 p-5 space-y-4">
              <div className="flex items-center space-x-2 border-b border-slate-100 pb-2">
                <Sliders className="h-4 w-4 text-blue-600" />
                <h3 className="text-sm font-bold text-slate-900">Perception &amp; OCR Screening Sensitivity</h3>
              </div>

              <div className="space-y-4 text-xs">
                <div>
                  <div className="flex justify-between font-semibold text-slate-700 mb-1">
                    <span>Minimum OCR Confidence for Automated Pass</span>
                    <span className="font-mono font-bold text-blue-600">{ocrConfidenceThreshold}%</span>
                  </div>
                  <input
                    type="range"
                    min="60"
                    max="95"
                    value={ocrConfidenceThreshold}
                    onChange={(e) => setOcrConfidenceThreshold(Number(e.target.value))}
                    className="w-full accent-blue-600 cursor-pointer"
                  />
                  <p className="text-[10px] text-slate-400 mt-0.5">
                    Declarations detected below this score are automatically flagged as &quot;Requires Review&quot;.
                  </p>
                </div>

                <div>
                  <div className="flex justify-between font-semibold text-slate-700 mb-1">
                    <span>Numeral Height Tolerance Margin (Schedule II)</span>
                    <span className="font-mono font-bold text-blue-600">± {fontHeightToleranceMm} mm</span>
                  </div>
                  <input
                    type="range"
                    min="0.1"
                    max="0.5"
                    step="0.05"
                    value={fontHeightToleranceMm}
                    onChange={(e) => setFontHeightToleranceMm(Number(e.target.value))}
                    className="w-full accent-blue-600 cursor-pointer"
                  />
                  <p className="text-[10px] text-slate-400 mt-0.5">
                    Compensates for perspective angle distortion and minor optical lens curvature.
                  </p>
                </div>
              </div>
            </div>

            {/* Card 2: Backend API Bridge */}
            <div className="bg-white rounded-xl shadow-xs border border-slate-200 p-5 space-y-4">
              <div className="flex items-center space-x-2 border-b border-slate-100 pb-2">
                <Server className="h-4 w-4 text-blue-600" />
                <h3 className="text-sm font-bold text-slate-900">Backend API Connection &amp; Health</h3>
              </div>

              <div className="space-y-3 text-xs">
                <div>
                  <label className="font-semibold text-slate-700 block mb-1">
                    REST API Base URL
                  </label>
                  <div className="flex space-x-2">
                    <input
                      type="text"
                      value={apiBaseUrl}
                      onChange={(e) => setApiBaseUrl(e.target.value)}
                      placeholder="http://localhost:8000/api/v1"
                      className="flex-1 px-3 py-1.5 border border-slate-300 rounded-md font-mono text-xs focus:outline-hidden focus:border-blue-500"
                    />
                    <button
                      type="button"
                      onClick={handleTestConnection}
                      disabled={isCheckingHealth}
                      className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded-md text-xs font-semibold shrink-0 cursor-pointer"
                    >
                      {isCheckingHealth ? 'Pinging...' : 'Test Ping'}
                    </button>
                  </div>
                </div>

                {healthResult && (
                  <div className={`p-3 rounded-lg border flex items-center justify-between ${
                    healthResult.online
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                      : 'bg-amber-50 border-amber-300 text-amber-900'
                  }`}>
                    <div className="flex items-center space-x-2">
                      <span className={`h-2.5 w-2.5 rounded-full ${healthResult.online ? 'bg-emerald-500' : 'bg-amber-500'}`}></span>
                      <span className="font-bold">
                        {healthResult.online ? 'Backend Connected' : 'Standalone / In-Memory Mode'}
                      </span>
                    </div>
                    <span className="font-mono text-[11px]">
                      {healthResult.online ? `${healthResult.latencyMs}ms response` : 'Fallback Active'}
                    </span>
                  </div>
                )}

                <div>
                  <label className="font-semibold text-slate-700 block mb-1">
                    Authorization Bearer Token (JWT)
                  </label>
                  <input
                    type="password"
                    value={bearerToken}
                    onChange={(e) => setBearerToken(e.target.value)}
                    placeholder="eyJhbGciOiJIUzI1NiIsIn..."
                    className="w-full px-3 py-1.5 border border-slate-300 rounded-md font-mono text-xs focus:outline-hidden focus:border-blue-500"
                  />
                  <p className="text-[10px] text-slate-400 mt-0.5">
                    Transmitted automatically in HTTP Authorization Bearer headers for secure API operations.
                  </p>
                </div>
              </div>
            </div>

          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              className="flex items-center space-x-1.5 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg text-xs shadow-sm transition cursor-pointer"
            >
              <Save className="h-4 w-4" />
              <span>Save System Parameters</span>
            </button>
          </div>
        </form>
      )}
    </div>
  );
};
