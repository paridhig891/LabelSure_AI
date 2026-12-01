import React, { useState, useEffect } from 'react';
import { 
  InspectionRecord, 
  ComplianceRule, 
  InspectorReview, 
  Violation,
  UserFoodProduct 
} from './types';
import { apiService } from './services/api';
import { consumerService } from './services/consumerService';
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

const FALLBACK_EMPTY_PRODUCT: UserFoodProduct = {
  id: 'PENDING-SCAN',
  name: 'No Product Scanned Yet',
  brand: 'Upload a food label to begin',
  category: 'Packaged Food',
  claimedNetWeight: '—',
  imageUrl: '',
  vegClassification: 'unknown',
  nutrition: {
    servingSize: '30 g',
    calories: 0,
    totalFat: 0,
    saturatedFat: 0,
    transFat: 0,
    carbohydrates: 0,
    totalSugar: 0,
    addedSugar: 0,
    protein: 0,
    sodium: 0,
    fiber: 0
  },
  ingredients: [],
  healthAlerts: [],
  dietaryFlags: {},
  alternatives: [],
  complianceSummary: {
    score: 0,
    status: 'REQUIRES_REVIEW',
    mrp: '—',
    batchNo: '—',
    expiryDate: '—',
    manufacturer: '—',
    grievanceContact: '—'
  }
};

const PortalLayout: React.FC = () => {
  const { user, isAuthenticated, login } = useAuth();
  const { showToast } = useToast();

  const userRole = user?.role || 'inspector';

  // Navigation State
  const [activeView, setActiveView] = useState<string>(userRole === 'inspector' ? 'dashboard' : 'user-scan');
  const [selectedInspection, setSelectedInspection] = useState<InspectionRecord | null>(null);
  const [presetScenarioForScan, setPresetScenarioForScan] = useState<'compliant' | 'violations' | 'review' | null>(null);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState<boolean>(false);

  // Active User Food Product & Catalog for Citizen Section
  const [userProducts, setUserProducts] = useState<UserFoodProduct[]>([]);
  const [currentUserProduct, setCurrentUserProduct] = useState<UserFoodProduct>(FALLBACK_EMPTY_PRODUCT);

  // Global Modals State
  const [showGlobalReportModal, setShowGlobalReportModal] = useState<boolean>(false);
  const [showGlobalReviewModal, setShowGlobalReviewModal] = useState<boolean>(false);
  const [targetViolationForReview, setTargetViolationForReview] = useState<Violation | null>(null);

  // Data Store (Loaded from MySQL Backend)
  const [inspections, setInspections] = useState<InspectionRecord[]>([]);
  const [rules, setRules] = useState<ComplianceRule[]>([]);

  useEffect(() => {
    if (!isAuthenticated || !user) return;
    const loadInitialData = async () => {
      try {
        if (user.role === 'inspector') {
          const [insp, r] = await Promise.all([
            apiService.getInspections().catch(() => []),
            apiService.getRules().catch(() => [])
          ]);
          setInspections(insp);
          setRules(r);
          if (insp.length > 0) {
            setSelectedInspection(insp[0]);
          }
        } else {
          const prods = await consumerService.getProducts().catch(() => []);
          if (prods.length > 0) {
            setUserProducts(prods);
            setCurrentUserProduct(prods[0]);
          }
        }
      } catch (err) {
        console.error('Failed to load backend data', err);
      }
    };
    loadInitialData();
  }, [isAuthenticated, user?.id, user?.role]);

  // Reset active view cleanly whenever the logged-in user or role changes
  useEffect(() => {
    if (!user) return;
    if (user.role === 'user') {
      setActiveView('user-scan');
    } else {
      setActiveView('dashboard');
    }
  }, [user?.id, user?.role]);

  const handleLaunchDemoScenario = async (scenario: 'compliant' | 'violations' | 'review') => {
    if (!isAuthenticated) {
      await login('LMO-MP-412', 'GovMetrology@2026');
    }
    setPresetScenarioForScan(scenario);
    if (userRole === 'inspector') {
      setActiveView('new-inspection');
      showToast('info', 'Preset Loaded', 'Ready to run Gemini Vision inspection.');
    } else {
      setActiveView('user-scan');
    }
  };

  const handleInspectionComplete = async (record: InspectionRecord) => {
    setInspections((prev) => [record, ...prev.filter((i) => i.id !== record.id)]);
    setSelectedInspection(record);
    setShowGlobalReportModal(true);
    showToast('success', 'Package Analysis Completed', 'Certificate generated and Rule 6 compliance evaluated.');
  };

  const handleSaveReview = async (review: InspectorReview) => {
    if (!selectedInspection) return;
    try {
      const updated = await apiService.submitInspectorReview(selectedInspection.id, review);
      if (updated) {
        setSelectedInspection(updated);
        setInspections((prev) => prev.map((i) => (i.id === updated.id ? updated : i)));
        showToast('success', 'Statutory Determination Recorded', 'Digitally signed and archived in MySQL.');
      }
    } catch (err: any) {
      showToast('error', 'Review Failed', err?.message || 'Could not save review.');
    }
    setShowGlobalReviewModal(false);
    setTargetViolationForReview(null);
  };

  const handleToggleRule = async (ruleId: string, currentActive: boolean) => {
    const updated = await apiService.updateRule(ruleId, { active: !currentActive });
    if (updated) {
      setRules((prev) => prev.map((r) => (r.ruleId === ruleId ? updated : r)));
      showToast('info', 'Rule Status Updated', `Statutory Rule ${ruleId} is now ${!currentActive ? 'Active' : 'Inactive'}.`);
    }
  };

  const handleAddRule = async (newRule: ComplianceRule) => {
    const created = await apiService.createRule(newRule);
    setRules((prev) => [created, ...prev]);
    showToast('success', 'Rule Registered', `New statutory rule ${created.ruleId} registered into Rule Engine.`);
  };

  const handleSelectUserProduct = (product: UserFoodProduct) => {
    setCurrentUserProduct(product);
    setUserProducts((prev) => [product, ...prev.filter((p) => p.id !== product.id)]);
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
      <Navbar
        onLaunchDemoScenario={handleLaunchDemoScenario}
        onNavigate={handleNavigate}
        selectedInspection={selectedInspection}
        isMobileSidebarOpen={isMobileSidebarOpen}
        onToggleMobileSidebar={() => setIsMobileSidebarOpen(!isMobileSidebarOpen)}
      />

      <div className="flex-1 flex overflow-hidden">
        <Sidebar
          activeView={activeView}
          onNavigate={handleNavigate}
          currentRole={userRole}
          pendingReviewsCount={pendingReviewsCount}
          isMobileOpen={isMobileSidebarOpen}
          onCloseMobile={() => setIsMobileSidebarOpen(false)}
        />

        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 bg-slate-50">
          {userRole === 'inspector' && activeView === 'dashboard' && (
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

          {userRole === 'inspector' && activeView === 'new-inspection' && (
            <NewInspectionView
              onInspectionComplete={handleInspectionComplete}
              presetScenario={presetScenarioForScan}
            />
          )}

          {userRole === 'inspector' && activeView === 'history' && (
            <InspectionHistoryView
              inspections={inspections}
              onSelectInspection={(insp) => {
                setSelectedInspection(insp);
                setShowGlobalReportModal(true);
              }}
            />
          )}

          {userRole === 'inspector' && activeView === 'reports' && (
            <ReportsArchiveView inspections={inspections} />
          )}

          {userRole === 'inspector' && activeView === 'rules' && (
            <RulesManagementView
              rules={rules}
              onToggleRule={handleToggleRule}
              onAddRule={handleAddRule}
              currentRole={userRole}
            />
          )}

          {userRole === 'user' && activeView === 'user-scan' && (
            <UserProductScannerView
              currentProduct={currentUserProduct}
              products={userProducts}
              onSelectProduct={handleSelectUserProduct}
              onNavigate={handleNavigate}
            />
          )}

          {userRole === 'user' && activeView === 'user-dietary' && (
            <UserDietaryFilterView
              currentProduct={currentUserProduct}
              onNavigate={handleNavigate}
            />
          )}

          {userRole === 'user' && activeView === 'user-health' && (
            <UserHealthWarningsView
              currentProduct={currentUserProduct}
              onNavigate={handleNavigate}
            />
          )}

          {userRole === 'user' && activeView === 'user-ingredients' && (
            <UserIngredientExplainerView
              currentProduct={currentUserProduct}
              onNavigate={handleNavigate}
            />
          )}

          {userRole === 'user' && activeView === 'user-recommendations' && (
            <UserRecommendationsView
              currentProduct={currentUserProduct}
              onNavigate={handleNavigate}
            />
          )}

          {userRole === 'user' && activeView === 'user-tracker' && (
            <UserNutritionTrackerView
              currentProduct={currentUserProduct}
              onNavigate={handleNavigate}
            />
          )}

          {userRole === 'user' && activeView === 'user-assistant' && (
            <UserAIAssistantView
              currentProduct={currentUserProduct}
              onNavigate={handleNavigate}
            />
          )}

          {activeView === 'settings' && <SettingsView />}
        </main>
      </div>

      {showGlobalReportModal && currentActiveInspection && (
        <InspectionReportModal
          inspection={currentActiveInspection}
          onClose={() => setShowGlobalReportModal(false)}
          onOpenReview={userRole === 'inspector' ? () => {
            setShowGlobalReportModal(false);
            setShowGlobalReviewModal(true);
          } : undefined}
        />
      )}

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
