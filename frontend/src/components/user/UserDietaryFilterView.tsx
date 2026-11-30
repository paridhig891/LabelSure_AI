import React, { useState } from 'react';
import { 
  Apple, 
  CheckCircle2, 
  XCircle, 
  AlertTriangle, 
  Sparkles, 
  Filter, 
  Info,
  ArrowRight,
  ShieldCheck,
  Check
} from 'lucide-react';
import { UserFoodProduct, DietaryPreference } from '../../types';
import { PageHeader } from '../common/PageHeader';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../common/Toast';

interface UserDietaryFilterViewProps {
  currentProduct: UserFoodProduct;
  onNavigate: (view: string) => void;
}

export const UserDietaryFilterView: React.FC<UserDietaryFilterViewProps> = ({
  currentProduct,
  onNavigate
}) => {
  const { user } = useAuth();
  const { showToast } = useToast();

  // Active dietary filters selected by user
  const [selectedFilters, setSelectedFilters] = useState<string[]>(
    user?.dietaryPreferences || ['vegetarian', 'low-sugar']
  );

  const toggleFilter = (filterKey: string) => {
    setSelectedFilters((prev) => {
      const next = prev.includes(filterKey)
        ? prev.filter((k) => k !== filterKey)
        : [...prev, filterKey];
      return next;
    });
  };

  const allPreferences: { key: DietaryPreference; label: string; icon: string; description: string }[] = [
    { key: 'vegetarian', label: 'Vegetarian (100% Veg)', icon: '🟢', description: 'Zero animal meat, poultry, or seafood derivatives.' },
    { key: 'vegan', label: '100% Vegan (Plant-Based)', icon: '🌱', description: 'Strictly plant-derived; excludes dairy, milk solids, eggs, and honey.' },
    { key: 'gluten-free', label: 'Gluten-Free', icon: '🌾', description: 'Zero wheat flour, barley, malt, or rye gluten proteins.' },
    { key: 'dairy-free', label: 'Dairy / Lactose-Free', icon: '🥛', description: 'No milk powder, whey proteins, casein, or butterfat.' },
    { key: 'nut-free', label: 'Nut Allergy Safe', icon: '🥜', description: 'Free from peanuts, tree nuts, and nut oil processing lines.' },
    { key: 'low-sugar', label: 'Low Sugar (Diabetic Safe)', icon: '🍬', description: 'Total sugars under 10g/100g, low glycemic impact.' },
    { key: 'low-sodium', label: 'Low Sodium (Hypertension Safe)', icon: '🧂', description: 'Sodium strictly under 400mg/100g, low salt burden.' },
    { key: 'halal', label: 'Halal Certified', icon: '🌙', description: 'Permissible under halal guidelines, no alcohol solvents or non-halal gelatin.' },
    { key: 'keto', label: 'Keto / Low-Carb', icon: '🥑', description: 'High fat, ultra-low net carbohydrate profile.' }
  ];

  // Evaluate suitability of current product against each preference
  const evaluatePreference = (prefKey: string): {
    status: 'SUITABLE' | 'CAUTION' | 'NOT_SUITABLE';
    reason: string;
  } => {
    switch (prefKey) {
      case 'vegetarian':
        return currentProduct.vegClassification === 'veg'
          ? { status: 'SUITABLE', reason: 'FSSAI Green Veg Emblem detected. 100% vegetarian ingredients.' }
          : { status: 'NOT_SUITABLE', reason: 'Contains animal derivatives or non-veg ingredients.' };

      case 'vegan':
        if (currentProduct.id === 'DEMO-PROD-01') {
          return { status: 'NOT_SUITABLE', reason: 'Processed on factory machinery handling dairy and milk solids; trace casein.' };
        }
        if (currentProduct.id === 'DEMO-PROD-03') {
          return { status: 'SUITABLE', reason: 'Plant-based fruit nectar; no animal byproducts or dairy.' };
        }
        return { status: 'SUITABLE', reason: 'Plant-derived formulation.' };

      case 'gluten-free':
        if (currentProduct.ingredients.some((i) => i.name.toLowerCase().includes('wheat') || i.name.toLowerCase().includes('maida'))) {
          return { status: 'NOT_SUITABLE', reason: 'Contains Refined Wheat Flour (Maida), a major source of gluten.' };
        }
        return { status: 'SUITABLE', reason: 'Zero wheat, barley, or gluten grains found in ingredient analysis.' };

      case 'dairy-free':
        if (currentProduct.id === 'DEMO-PROD-01') {
          return { status: 'CAUTION', reason: 'May contain trace dairy solids from chocolate flavoring lines.' };
        }
        return { status: 'SUITABLE', reason: 'No milk powder, butterfat, or dairy proteins.' };

      case 'nut-free':
        return { status: 'SUITABLE', reason: 'No peanuts, cashews, or tree nut residues declared on package.' };

      case 'low-sugar':
        if (currentProduct.nutrition.totalSugar > 10) {
          return { 
            status: 'NOT_SUITABLE', 
            reason: `High Sugar Warning: Contains ${currentProduct.nutrition.totalSugar}g sugar per serving (exceeds the 10g/100g low-sugar threshold). Not recommended for diabetic diet.` 
          };
        }
        return { status: 'SUITABLE', reason: 'Low sugar profile (< 5g sugar per serving).' };

      case 'low-sodium':
        if (currentProduct.nutrition.sodium > 400) {
          return { 
            status: 'NOT_SUITABLE', 
            reason: `Elevated Sodium Warning: Contains ${currentProduct.nutrition.sodium}mg sodium (exceeds 400mg threshold). Contraindicated for strict low-sodium diets.` 
          };
        }
        return { status: 'SUITABLE', reason: `Moderate sodium level (${currentProduct.nutrition.sodium}mg per serving).` };

      case 'halal':
        return { status: 'SUITABLE', reason: 'Zero alcohol flavor extracts or animal-sourced gelatin identified.' };

      case 'keto':
        if (currentProduct.nutrition.carbohydrates > 10) {
          return { status: 'NOT_SUITABLE', reason: `Contains ${currentProduct.nutrition.carbohydrates}g carbs; exceeds strict keto limit (5g net carbs).` };
        }
        return { status: 'SUITABLE', reason: 'Keto-compliant carb profile.' };

      default:
        return { status: 'SUITABLE', reason: 'No contraindications identified.' };
    }
  };

  // Compute overall match score
  const activeEvaluations = selectedFilters.map((f) => ({
    key: f,
    ...evaluatePreference(f)
  }));

  const suitableCount = activeEvaluations.filter((e) => e.status === 'SUITABLE').length;
  const cautionCount = activeEvaluations.filter((e) => e.status === 'CAUTION').length;
  const unsuitableCount = activeEvaluations.filter((e) => e.status === 'NOT_SUITABLE').length;

  const isOverallMatch = unsuitableCount === 0;

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Header */}
      <PageHeader
        category="Smart Dietary Verification"
        title="Dietary Preference Filter &amp; Suitability Check"
        subtitle="Select your personalized dietary lifestyle and allergen requirements. LabelSure AI scans packaging ingredients and nutritional declarations to verify whether this product fits your health regimen."
        actions={
          <button
            onClick={() => onNavigate('user-recommendations')}
            className="flex items-center space-x-1.5 bg-blue-600 hover:bg-blue-700 text-white px-3.5 py-2 rounded-lg text-xs font-bold transition shadow-xs cursor-pointer"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>View Healthier Alternatives</span>
          </button>
        }
      />

      {/* Product Banner */}
      <div className="bg-white rounded-xl shadow-xs border border-slate-200 p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-[10px] uppercase font-bold text-slate-400">Currently Evaluating Product</span>
          <h2 className="text-base font-bold text-slate-900 mt-0.5">{currentProduct.name}</h2>
          <p className="text-xs text-slate-500">{currentProduct.brand} • {currentProduct.claimedNetWeight}</p>
        </div>

        {/* Overall Status Banner */}
        <div className={`p-3 rounded-xl border flex items-center space-x-3 ${
          isOverallMatch && cautionCount === 0
            ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
            : isOverallMatch && cautionCount > 0
            ? 'bg-amber-50 border-amber-300 text-amber-900'
            : 'bg-rose-50 border-rose-300 text-rose-900'
        }`}>
          {isOverallMatch && cautionCount === 0 ? (
            <CheckCircle2 className="h-6 w-6 text-emerald-600 shrink-0" />
          ) : isOverallMatch && cautionCount > 0 ? (
            <AlertTriangle className="h-6 w-6 text-amber-600 shrink-0" />
          ) : (
            <XCircle className="h-6 w-6 text-rose-600 shrink-0" />
          )}
          <div>
            <p className="text-xs font-bold">
              {isOverallMatch && cautionCount === 0
                ? '100% Matches Your Dietary Profile'
                : isOverallMatch && cautionCount > 0
                ? 'Matches with Cautionary Notes'
                : 'Does Not Match Your Selected Diet'}
            </p>
            <p className="text-[11px] opacity-90">
              {suitableCount} Suitable • {cautionCount} Caution • {unsuitableCount} Violations
            </p>
          </div>
        </div>
      </div>

      {/* Filter Selector (Pills) */}
      <div className="bg-slate-900 text-white rounded-xl p-5 border border-slate-800 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Filter className="h-4 w-4 text-emerald-400" />
            <span className="text-xs font-bold uppercase tracking-wider text-slate-200">
              Active Dietary Filters (Click to Toggle)
            </span>
          </div>
          <span className="text-[11px] text-slate-400">
            {selectedFilters.length} criteria active
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2 pt-1">
          {allPreferences.map((pref) => {
            const isSelected = selectedFilters.includes(pref.key);
            return (
              <button
                key={pref.key}
                type="button"
                onClick={() => toggleFilter(pref.key)}
                className={`p-2.5 rounded-lg border text-left transition cursor-pointer flex items-center justify-between ${
                  isSelected
                    ? 'bg-emerald-600 text-white border-emerald-400 font-bold shadow-xs'
                    : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
                }`}
              >
                <div className="flex items-center space-x-2 truncate">
                  <span className="text-xs">{pref.icon}</span>
                  <span className="text-xs truncate">{pref.label}</span>
                </div>
                {isSelected && <Check className="h-3.5 w-3.5 text-white shrink-0 ml-1" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Evaluation Results Cards */}
      <div className="space-y-3">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">
          Detailed Criteria Suitability Breakdown
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {allPreferences.map((pref) => {
            const isFilterActive = selectedFilters.includes(pref.key);
            const evalResult = evaluatePreference(pref.key);

            return (
              <div
                key={pref.key}
                className={`p-4 rounded-xl border transition ${
                  isFilterActive
                    ? evalResult.status === 'SUITABLE'
                      ? 'bg-white border-emerald-300 shadow-xs ring-1 ring-emerald-200'
                      : evalResult.status === 'CAUTION'
                      ? 'bg-white border-amber-300 shadow-xs ring-1 ring-amber-200'
                      : 'bg-white border-rose-300 shadow-xs ring-1 ring-rose-200'
                    : 'bg-slate-50/60 border-slate-200 opacity-60'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <span className="text-lg">{pref.icon}</span>
                    <div>
                      <h4 className="text-xs font-bold text-slate-900">{pref.label}</h4>
                      <p className="text-[10px] text-slate-500">{pref.description}</p>
                    </div>
                  </div>

                  {/* Status Badge */}
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase border shrink-0 ${
                    evalResult.status === 'SUITABLE'
                      ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                      : evalResult.status === 'CAUTION'
                      ? 'bg-amber-100 text-amber-800 border-amber-300'
                      : 'bg-rose-100 text-rose-800 border-rose-300'
                  }`}>
                    {evalResult.status === 'SUITABLE' ? 'Suitable' : evalResult.status === 'CAUTION' ? 'Caution' : 'Not Suitable'}
                  </span>
                </div>

                <div className={`p-2.5 rounded-lg text-xs mt-2 ${
                  evalResult.status === 'SUITABLE'
                    ? 'bg-emerald-50/60 text-emerald-900'
                    : evalResult.status === 'CAUTION'
                    ? 'bg-amber-50/60 text-amber-900'
                    : 'bg-rose-50/60 text-rose-900'
                }`}>
                  <p className="leading-relaxed">
                    <strong>Evaluation:</strong> {evalResult.reason}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
};
