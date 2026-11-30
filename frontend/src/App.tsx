import React, { useState, useEffect } from 'react';
import { 
  InspectionRecord, 
  ComplianceRule, 
  InspectorReview, 
  DeclarationItem, 
  Violation,
  UserFoodProduct 
} from './types';
import { apiService } from './services/api';
import { mockInspections } from './data/mockInspections';
import { defaultComplianceRules } from './data/complianceRules';
import { sampleUserProducts } from './data/userFoodData';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { LoginView } from './components/auth/LoginView';

// Officer Surveillance Views
import { DashboardView } from './components/dashboard/DashboardView';
import { NewInspectionView } from './components/inspection/NewInspectionView';
import { InspectionHistoryView } from './components/inspection/InspectionHistoryView';
import { RulesManagementView } from './components/rules/RulesManagementView';
import { ReportsArchiveView } from './components/reports/ReportsArchiveView';
import { InspectionReportModal } from './components/reports/InspectionReportModal';
import { ManualReviewModal } from './components/inspection/ManualReviewModal';
import { SettingsView } from './components/settings/SettingsView';

// Citizen / Consumer Views
import { UserProductScannerView } from './components/user/UserProductScannerView';
import { UserDietaryFilterView } from './components/user/UserDietaryFilterView';
import { UserHealthWarningsView } from './components/user/UserHealthWarningsView';
import { UserIngredientExplainerView } from './components/user/UserIngredientExplainerView';
import { UserRecommendationsView } from './components/user/UserRecommendationsView';
import { UserNutritionTrackerView } from './components/user/UserNutritionTrackerView';
import { UserAIAssistantView } from './components/user/UserAIAssistantView';

import { useToast } from './components/common/Toast';

const PortalLayout: React.FC = () => {
  const { user, isAuthenticated, login } = useAuth();
  const { showToast } = useToast();

  const userRole = user?.role || 'inspector';

  // Navigation State
  const [activeView, setActiveView] = useState<string>(userRole === 'inspector' ? 'dashboard' : 'user-scan');
  const [selectedInspection, setSelectedInspection] = useState<InspectionRecord | null>(mockInspections[0]);
  const [presetScenarioForScan, setPresetScenarioForScan] = useState<'compliant' | 'violations' | 'review' | null>(null);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState<boolean>(false);

  // Active User Food Product for Citizen Section
  const [currentUserProduct, setCurrentUserProduct] = useState<UserFoodProduct>(sampleUserProducts[0]);

  // Global Modals State
  const [showGlobalReportModal, setShowGlobalReportModal] = useState<boolean>(false);
  const [showGlobalReviewModal, setShowGlobalReviewModal] = useState<boolean>(false);
  const [targetViolationForReview, setTargetViolationForReview] = useState<Violation | null>(null);

  // Data Store
  const [inspections, setInspections] = useState<InspectionRecord[]>(mockInspections);
  const [rules, setRules] = useState<ComplianceRule[]>(defaultComplianceRules);

  useEffect(() => {
    const loadInitialData = async () => {
      const insp = await apiService.getInspections();
      const r = await apiService.getRules();
      setInspections(insp);
      setRules(r);
      if (insp.length > 0 && !selectedInspection) {
        setSelectedInspection(insp[0]);
      }
    };
    loadInitialData();
  }, []);

  // Update active view when role changes
  useEffect(() => {
    if (userRole === 'user' && !activeView.startsWith('user-') && activeView !== 'settings') {
      setActiveView('user-scan');
    } else if (userRole === 'inspector' && activeView.startsWith('user-')) {
      setActiveView('dashboard');
    }
  }, [userRole]);

  // Quick Demo Trigger for package pipeline evaluation
  const handleLaunchDemoScenario = async (scenario: 'compliant' | 'violations' | 'review') => {
    if (!isAuthenticated) {
      await login('LMO-MP-412');
    }
    let targetId = 'INSP-2026-0891';
    if (scenario === 'violations') targetId = 'INSP-2026-0892';
    if (scenario === 'review') targetId = 'INSP-2026-0893';

    const match = inspections.find((i) => i.id === targetId) || inspections[0];
    setSelectedInspection(match);

    // Map to consumer demo product as well
    if (scenario === 'violations') {
      setCurrentUserProduct(sampleUserProducts[1]);
    } else {
      setCurrentUserProduct(sampleUserProducts[0]);
    }

    if (userRole === 'inspector') {
      setShowGlobalReportModal(true);
      showToast('info', 'Loaded standard package certificate', match.product.name);
    } else {
      setActiveView('user-scan');
      showToast('info', 'Loaded consumer food evaluation', match.product.name);
    }
  };

  // When Inspector runs analysis from "Start New Inspection"
  const handleInspectionComplete = async (record: InspectionRecord) => {
    const saved = await apiService.saveInspection(record);
    setInspections((prev) => [saved, ...prev.filter((i) => i.id !== saved.id)]);
    setSelectedInspection(saved);
    setShowGlobalReportModal(true);
    showToast('success', 'Package Analysis Completed', 'Certificate generated and Rule 6 compliance evaluated.');
  };

  // When Inspector saves review determination
  const handleSaveReview = async (review: InspectorReview) => {
    if (!selectedInspection) return;
    const updated = await apiService.submitInspectorReview(selectedInspection.id, review);
    if (updated) {
      setSelectedInspection(updated);
      setInspections((prev) => prev.map((i) => (i.id === updated.id ? updated : i)));
      showToast('success', 'Statutory Determination Recorded', 'Digitally signed and archived in inspection certificates.');
    }
    setShowGlobalReviewModal(false);
    setTargetViolationForReview(null);
  };

  // Rules management
  const handleToggleRule = async (ruleId: string, currentActive: boolean) => {
    const updated = await apiService.updateRule(ruleId, { active: !currentActive });
    if (updated) {
      setRules((prev) => prev.map((r) => (r.ruleId === ruleId ? updated! : r)));
      showToast('info', 'Rule Status Updated', `Statutory Rule ${ruleId} is now ${!currentActive ? 'Active' : 'Inactive'}.`);
    }
  };

  const handleAddRule = async (newRule: ComplianceRule) => {
    const created = await apiService.createRule(newRule);
    setRules((prev) => [created, ...prev]);
    showToast('success', 'Rule Registered', `New statutory rule ${created.ruleId} registered into Rule Engine.`);
  };

  const handleNavigate = (view: string) => {
    setActiveView(view);
    setIsMobileSidebarOpen(false);
  };

  const pendingReviewsCount = inspections.filter((i) => i.status === 'REQUIRES_REVIEW').length;
  const currentActiveInspection = selectedInspection || inspections[0];

  if (!isAuthenticated) {
    return (
      <LoginView
        onLaunchDemoScenario={handleLaunchDemoScenario}
      />
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-900">
      {/* Top Navigation Bar */}
      <Navbar
        onLaunchDemoScenario={handleLaunchDemoScenario}
        onNavigate={handleNavigate}
        selectedInspection={selectedInspection}
        isMobileSidebarOpen={isMobileSidebarOpen}
        onToggleMobileSidebar={() => setIsMobileSidebarOpen(!isMobileSidebarOpen)}
      />

      {/* Main Workspace: Sidebar + Viewport */}
      <div className="flex-1 flex overflow-hidden">
        
        {/* Sidebar */}
        <Sidebar
          activeView={activeView}
          onNavigate={handleNavigate}
          currentRole={userRole}
          pendingReviewsCount={pendingReviewsCount}
          isMobileOpen={isMobileSidebarOpen}
          onCloseMobile={() => setIsMobileSidebarOpen(false)}
        />

        {/* View Content Area */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 bg-slate-50">
          
          {/* ======================================================== */}
          {/* SECTION A: ENFORCEMENT OFFICER VIEWS                     */}
          {/* ======================================================== */}
          
          {/* 1. Dashboard View */}
          {activeView === 'dashboard' && (
            <DashboardView
              inspections={inspections}
              onNavigate={handleNavigate}
              onSelectInspection={(insp) => {
                setSelectedInspection(insp);
                setShowGlobalReportModal(true);
              }}
              onLaunchDemoScenario={handleLaunchDemoScenario}
            />
          )}

          {/* 2. New Inspection Intake */}
          {activeView === 'new-inspection' && (
            <NewInspectionView
              onInspectionComplete={handleInspectionComplete}
              presetScenario={presetScenarioForScan}
            />
          )}

          {/* 3. Inspection History */}
          {activeView === 'history' && (
            <InspectionHistoryView
              inspections={inspections}
              onSelectInspection={(insp) => {
                setSelectedInspection(insp);
                setShowGlobalReportModal(true);
              }}
            />
          )}

          {/* 4. Inspection Certificates Archive */}
          {activeView === 'reports' && (
            <ReportsArchiveView inspections={inspections} />
          )}

          {/* 5. Compliance Rules Management */}
          {activeView === 'rules' && (
            <RulesManagementView
              rules={rules}
              onToggleRule={handleToggleRule}
              onAddRule={handleAddRule}
              currentRole={userRole}
            />
          )}

          {/* ======================================================== */}
          {/* SECTION B: CITIZEN / USER VIEWS (All 7 Features)         */}
          {/* ======================================================== */}

          {/* 1. User Product Scanner & Report */}
          {activeView === 'user-scan' && (
            <UserProductScannerView
              currentProduct={currentUserProduct}
              onSelectProduct={(p) => setCurrentUserProduct(p)}
              onNavigate={handleNavigate}
            />
          )}

          {/* 2. Dietary Preference Filter */}
          {activeView === 'user-dietary' && (
            <UserDietaryFilterView
              currentProduct={currentUserProduct}
              onNavigate={handleNavigate}
            />
          )}

          {/* 3. Health Warnings */}
          {activeView === 'user-health' && (
            <UserHealthWarningsView
              currentProduct={currentUserProduct}
              onNavigate={handleNavigate}
            />
          )}

          {/* 4. Ingredient Explanation */}
          {activeView === 'user-ingredients' && (
            <UserIngredientExplainerView
              currentProduct={currentUserProduct}
              onNavigate={handleNavigate}
            />
          )}

          {/* 5. Personalized Recommendations */}
          {activeView === 'user-recommendations' && (
            <UserRecommendationsView
              currentProduct={currentUserProduct}
              onNavigate={handleNavigate}
            />
          )}

          {/* 6. Food Consumption & Nutrition Tracking */}
          {activeView === 'user-tracker' && (
            <UserNutritionTrackerView
              currentProduct={currentUserProduct}
              onNavigate={handleNavigate}
            />
          )}

          {/* 7. AI Food Assistant */}
          {activeView === 'user-assistant' && (
            <UserAIAssistantView
              currentProduct={currentUserProduct}
              onNavigate={handleNavigate}
            />
          )}

          {/* Settings & Profile (shared / tailored) */}
          {activeView === 'settings' && <SettingsView />}

        </main>
      </div>

      {/* Global Official Inspection Report Modal */}
      {showGlobalReportModal && currentActiveInspection && (
        <InspectionReportModal
          inspection={currentActiveInspection}
          onClose={() => setShowGlobalReportModal(false)}
        />
      )}

      {/* Global Inspector Review Modal */}
      {showGlobalReviewModal && currentActiveInspection && (
        <ManualReviewModal
          inspection={currentActiveInspection}
          targetViolation={targetViolationForReview}
          onClose={() => {
            setShowGlobalReviewModal(false);
            setTargetViolationForReview(null);
          }}
          onSubmitReview={handleSaveReview}
        />
      )}
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <AuthProvider>
      <PortalLayout />
    </AuthProvider>
  );
};

export default App;
