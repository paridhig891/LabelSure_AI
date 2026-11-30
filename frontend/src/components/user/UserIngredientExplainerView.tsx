import React, { useState } from 'react';
import { 
  BookOpen, 
  Search, 
  ShieldCheck, 
  AlertTriangle, 
  Info, 
  CheckCircle2, 
  Sparkles, 
  ExternalLink,
  Tag
} from 'lucide-react';
import { UserFoodProduct } from '../../types';
import { commonFoodAdditivesDict } from '../../data/userFoodData';
import { PageHeader } from '../common/PageHeader';

interface UserIngredientExplainerViewProps {
  currentProduct: UserFoodProduct;
  onNavigate: (view: string) => void;
}

export const UserIngredientExplainerView: React.FC<UserIngredientExplainerViewProps> = ({
  currentProduct,
  onNavigate
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');

  // All entries from dictionary + current product ingredients
  const allAdditives = Object.values(commonFoodAdditivesDict);

  // Filter dictionary based on search query
  const filteredGlossary = allAdditives.filter((item) => {
    const matchesSearch = 
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.insCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.explanation.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'ALL' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const categories = ['ALL', 'Emulsifier', 'Flavor Enhancer', 'Raising Agent', 'Acidity Regulator & Antioxidant', 'Food Coloring', 'Fats & Oils', 'Sweetener & Humectant'];

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Header */}
      <PageHeader
        category="Ingredient Transparency Engine"
        title="Ingredient Explainer &amp; Additive Radar"
        subtitle="Decode complex food chemical names, INS / E-numbers, and artificial food additives into simple, plain English explanations with safety ratings and functional purposes."
      />

      {/* Scanned Product Ingredients Section */}
      <div className="bg-white rounded-xl shadow-xs border border-slate-200 p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-slate-100 gap-2">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Ingredients Extracted From Package Label
            </span>
            <h2 className="text-base font-bold text-slate-900 mt-0.5">
              {currentProduct.name}
            </h2>
          </div>
          <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
            {currentProduct.ingredients.length} Total Ingredients Analyzed
          </span>
        </div>

        {/* Product Ingredients Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {currentProduct.ingredients.map((ing, idx) => {
            const isAdditive = ing.insCode || ing.category !== 'Base Cereal' && ing.category !== 'Mineral';
            return (
              <div
                key={idx}
                className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 hover:bg-slate-50 transition space-y-2.5"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="text-xs font-bold text-slate-900">{ing.name}</span>
                      {ing.insCode && (
                        <span className="text-[10px] font-mono font-bold bg-blue-100 text-blue-800 px-1.5 py-0.2 rounded">
                          {ing.insCode}
                        </span>
                      )}
                    </div>
                    <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-wide">
                      Category: {ing.category}
                    </span>
                  </div>

                  {/* Safety Rating */}
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                    ing.safetyRating === 'safe'
                      ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                      : ing.safetyRating === 'moderate'
                      ? 'bg-amber-50 text-amber-800 border-amber-300'
                      : 'bg-rose-50 text-rose-800 border-rose-300'
                  }`}>
                    {ing.safetyRating === 'safe' ? 'Safe' : ing.safetyRating === 'moderate' ? 'Moderate' : 'Caution'}
                  </span>
                </div>

                <div className="text-xs space-y-1.5 text-slate-700">
                  <p>
                    <strong className="text-slate-900">Why the manufacturer added it:</strong> {ing.purpose}
                  </p>
                  <p className="bg-white p-2.5 rounded-lg border border-slate-200 text-slate-600 leading-relaxed text-[11px]">
                    💡 <strong>In Plain English:</strong> {ing.plainExplanation}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Searchable Food Additive Dictionary */}
      <div className="bg-white rounded-xl shadow-xs border border-slate-200 p-6 space-y-5">
        <div className="border-b border-slate-100 pb-4">
          <h3 className="text-sm font-bold text-slate-900 flex items-center space-x-2">
            <BookOpen className="h-4 w-4 text-blue-600" />
            <span>Searchable Food Additives &amp; INS Database</span>
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Look up any additive number (e.g. INS 322, INS 621, INS 150d) to understand what you are consuming.
          </p>
        </div>

        {/* Search Input & Category Pills */}
        <div className="space-y-3">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name, INS code (e.g. INS 500), or keyword..."
              className="w-full bg-slate-50 border border-slate-300 rounded-lg pl-9 pr-3 py-2 text-xs text-slate-900 placeholder-slate-400 focus:outline-hidden focus:border-blue-500"
            />
          </div>

          <div className="flex flex-wrap gap-1.5">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`text-[11px] px-3 py-1 rounded-full font-semibold border transition cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Additive Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredGlossary.map((item, idx) => (
            <div
              key={idx}
              className="p-4 rounded-xl border border-slate-200 bg-slate-50/40 space-y-2 text-xs"
            >
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">{item.name}</h4>
                  <span className="text-[10px] font-mono font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                    {item.insCode}
                  </span>
                </div>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                  item.safety === 'safe'
                    ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                    : item.safety === 'moderate'
                    ? 'bg-amber-50 text-amber-800 border-amber-300'
                    : 'bg-rose-50 text-rose-800 border-rose-300'
                }`}>
                  {item.safety === 'safe' ? 'Safe' : item.safety === 'moderate' ? 'Moderate' : 'Caution'}
                </span>
              </div>

              <p className="text-slate-600 leading-relaxed">
                {item.explanation}
              </p>

              <div className="p-2.5 bg-white rounded-lg border border-slate-200 text-[11px] text-slate-600">
                <strong className="text-slate-800">Health Impact:</strong> {item.healthNotes}
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
