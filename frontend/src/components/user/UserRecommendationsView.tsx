import React, { useState } from 'react';
import { 
  Sparkles, 
  ArrowRight, 
  CheckCircle2, 
  ArrowDownRight, 
  Scale, 
  HeartPulse, 
  Apple, 
  ShieldCheck,
  Filter
} from 'lucide-react';
import { UserFoodProduct, ProductAlternative } from '../../types';
import { PageHeader } from '../common/PageHeader';

interface UserRecommendationsViewProps {
  currentProduct: UserFoodProduct;
  onNavigate: (view: string) => void;
}

export const UserRecommendationsView: React.FC<UserRecommendationsViewProps> = ({
  currentProduct,
  onNavigate
}) => {
  const [priorityFilter, setPriorityFilter] = useState<'ALL' | 'LOWER_SUGAR' | 'LOWER_SODIUM' | 'HIGH_PROTEIN'>('ALL');

  const nut = currentProduct.nutrition;
  const alternatives = currentProduct.alternatives || [];

  const filteredAlternatives = alternatives.filter((alt) => {
    if (priorityFilter === 'LOWER_SUGAR') return alt.sugar < nut.totalSugar;
    if (priorityFilter === 'LOWER_SODIUM') return alt.sodium < nut.sodium;
    if (priorityFilter === 'HIGH_PROTEIN') return alt.protein > nut.protein;
    return true;
  });

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Header */}
      <PageHeader
        category="Personalized Nutrition Intelligence"
        title="Healthier Product Alternatives &amp; Recommendations"
        subtitle="Intelligent product substitutes curated to reduce refined sugar, lower blood pressure sodium risk, eliminate cheap palm oil fats, and optimize protein intake."
      />

      {/* Comparison Header Card */}
      <div className="bg-slate-900 text-white rounded-xl p-5 border border-slate-800 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <span className="text-[10px] uppercase font-bold text-slate-400">Current Scanned Benchmark Product</span>
            <h2 className="text-base font-bold text-white mt-0.5">{currentProduct.name}</h2>
            <p className="text-xs text-slate-400">{currentProduct.brand} • {currentProduct.claimedNetWeight}</p>
          </div>

          <div className="flex items-center space-x-2 text-xs">
            <span className="bg-slate-800 text-slate-300 px-3 py-1.5 rounded-lg border border-slate-700 font-mono">
              Calories: {nut.calories} kcal
            </span>
            <span className="bg-rose-950/80 text-rose-300 px-3 py-1.5 rounded-lg border border-rose-800 font-mono">
              Sugar: {nut.totalSugar}g
            </span>
            <span className="bg-amber-950/80 text-amber-300 px-3 py-1.5 rounded-lg border border-amber-800 font-mono">
              Sodium: {nut.sodium}mg
            </span>
          </div>
        </div>

        {/* Priority Filter Tabs */}
        <div className="pt-2 border-t border-slate-800 flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-slate-400 mr-2 flex items-center space-x-1">
            <Filter className="h-3.5 w-3.5 text-blue-400" />
            <span>Health Priority:</span>
          </span>
          <button
            onClick={() => setPriorityFilter('ALL')}
            className={`px-3 py-1 rounded-lg text-xs font-bold transition cursor-pointer ${
              priorityFilter === 'ALL'
                ? 'bg-blue-600 text-white'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            All Healthier Matches
          </button>
          <button
            onClick={() => setPriorityFilter('LOWER_SUGAR')}
            className={`px-3 py-1 rounded-lg text-xs font-bold transition cursor-pointer ${
              priorityFilter === 'LOWER_SUGAR'
                ? 'bg-emerald-600 text-white'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            Lowest Added Sugar
          </button>
          <button
            onClick={() => setPriorityFilter('LOWER_SODIUM')}
            className={`px-3 py-1 rounded-lg text-xs font-bold transition cursor-pointer ${
              priorityFilter === 'LOWER_SODIUM'
                ? 'bg-emerald-600 text-white'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            Low Sodium / Heart Healthy
          </button>
          <button
            onClick={() => setPriorityFilter('HIGH_PROTEIN')}
            className={`px-3 py-1 rounded-lg text-xs font-bold transition cursor-pointer ${
              priorityFilter === 'HIGH_PROTEIN'
                ? 'bg-emerald-600 text-white'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            Higher Protein &amp; Fiber
          </button>
        </div>
      </div>

      {/* Recommended Alternatives Cards */}
      <div className="space-y-4">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600 flex items-center space-x-1.5">
          <Sparkles className="h-4 w-4 text-emerald-600" />
          <span>Recommended Alternative Products</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filteredAlternatives.map((alt) => {
            const sugarDiff = Math.round(((nut.totalSugar - alt.sugar) / Math.max(nut.totalSugar, 1)) * 100);
            const sodiumDiff = Math.round(((nut.sodium - alt.sodium) / Math.max(nut.sodium, 1)) * 100);

            return (
              <div
                key={alt.id}
                className="bg-white rounded-xl shadow-xs border border-slate-200 p-5 space-y-4 hover:border-emerald-300 transition"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">{alt.name}</h4>
                    <p className="text-xs text-slate-500">{alt.brand} • {alt.category}</p>
                  </div>
                  <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded-full border border-emerald-300">
                    Recommended
                  </span>
                </div>

                {/* Highlights Banner */}
                <div className="p-3 bg-emerald-50/70 border border-emerald-200 rounded-lg text-xs text-emerald-900 leading-relaxed font-medium">
                  🌿 <strong>Why it is better:</strong> {alt.healthyHighlight}
                </div>

                {/* Dietary Badges */}
                <div className="flex flex-wrap gap-1.5">
                  {alt.dietaryBadges.map((badge, bIdx) => (
                    <span
                      key={bIdx}
                      className="text-[10px] font-semibold bg-slate-100 text-slate-700 px-2 py-0.5 rounded"
                    >
                      {badge}
                    </span>
                  ))}
                </div>

                {/* Side-by-side metric comparison */}
                <div className="grid grid-cols-4 gap-2 pt-2 border-t border-slate-100 text-center text-xs">
                  <div className="p-2 bg-slate-50 rounded">
                    <span className="text-[10px] text-slate-500 block uppercase">Calories</span>
                    <span className="font-bold text-slate-900 font-mono">{alt.calories}</span>
                    <span className="text-[10px] text-slate-400 block">kcal</span>
                  </div>

                  <div className="p-2 bg-slate-50 rounded">
                    <span className="text-[10px] text-slate-500 block uppercase">Sugar</span>
                    <span className="font-bold text-emerald-700 font-mono">{alt.sugar}g</span>
                    {sugarDiff > 0 && (
                      <span className="text-[10px] text-emerald-600 font-bold block flex items-center justify-center">
                        <ArrowDownRight className="h-3 w-3" />
                        <span>{sugarDiff}%</span>
                      </span>
                    )}
                  </div>

                  <div className="p-2 bg-slate-50 rounded">
                    <span className="text-[10px] text-slate-500 block uppercase">Sodium</span>
                    <span className="font-bold text-emerald-700 font-mono">{alt.sodium}mg</span>
                    {sodiumDiff > 0 && (
                      <span className="text-[10px] text-emerald-600 font-bold block flex items-center justify-center">
                        <ArrowDownRight className="h-3 w-3" />
                        <span>{sodiumDiff}%</span>
                      </span>
                    )}
                  </div>

                  <div className="p-2 bg-slate-50 rounded">
                    <span className="text-[10px] text-slate-500 block uppercase">Protein</span>
                    <span className="font-bold text-indigo-700 font-mono">{alt.protein}g</span>
                    <span className="text-[10px] text-indigo-600 block">Higher</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
};
