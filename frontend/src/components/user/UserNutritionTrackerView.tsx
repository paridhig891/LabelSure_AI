import React, { useState, useEffect } from 'react';
import { 
  Calculator, 
  Plus, 
  Trash2, 
  Flame, 
  HeartPulse, 
  CheckCircle2, 
  AlertTriangle, 
  RefreshCw, 
  Clock, 
  Calendar,
  UtensilsCrossed,
  ArrowRight
} from 'lucide-react';
import { UserFoodProduct, ConsumptionLogEntry } from '../../types';
import { PageHeader } from '../common/PageHeader';
import { useToast } from '../common/Toast';

interface UserNutritionTrackerViewProps {
  currentProduct: UserFoodProduct;
  onNavigate: (view: string) => void;
}

const STORAGE_KEY = 'labelsure_nutrition_log_v1';

export const UserNutritionTrackerView: React.FC<UserNutritionTrackerViewProps> = ({
  currentProduct,
  onNavigate
}) => {
  const { showToast } = useToast();

  // Serving intake quantity state
  const [servings, setServings] = useState<number>(1);
  const [portionMode, setPortionMode] = useState<'servings' | 'grams'>('servings');
  const [customGrams, setCustomGrams] = useState<number>(30);

  // Cumulative intake log
  const [logEntries, setLogEntries] = useState<ConsumptionLogEntry[]>([]);

  // Load saved intake log from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        setLogEntries(JSON.parse(saved));
      } else {
        // Initial demo entry
        const initialLog: ConsumptionLogEntry[] = [
          {
            id: 'LOG-001',
            timestamp: new Date(Date.now() - 3600000 * 3).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            productName: 'FreshBite Choco Delight Biscuits',
            quantityServings: 1,
            totalGrams: 30,
            calories: 144,
            sugar: 11.2,
            fat: 6.2,
            saturatedFat: 3.4,
            protein: 1.8,
            sodium: 118
          }
        ];
        setLogEntries(initialLog);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(initialLog));
      }
    } catch {
      console.warn('Could not read saved nutrition log');
    }
  }, []);

  // Save to localStorage when logEntries update
  const saveLog = (updated: ConsumptionLogEntry[]) => {
    setLogEntries(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch (e) {
      console.error('Storage error', e);
    }
  };

  const nut = currentProduct.nutrition;
  // Grams multiplier based on whether user entered servings or grams
  const multiplier = portionMode === 'servings' ? servings : customGrams / 30;

  // Real-time calculated nutrient values for the entered quantity
  const calcCalories = Math.round(nut.calories * multiplier);
  const calcSugar = Number((nut.totalSugar * multiplier).toFixed(1));
  const calcFat = Number((nut.totalFat * multiplier).toFixed(1));
  const calcSatFat = Number((nut.saturatedFat * multiplier).toFixed(1));
  const calcProtein = Number((nut.protein * multiplier).toFixed(1));
  const calcSodium = Math.round(nut.sodium * multiplier);
  const calcGrams = Math.round(30 * multiplier);

  // Add current calculated intake to cumulative log
  const handleLogIntake = () => {
    const newEntry: ConsumptionLogEntry = {
      id: `LOG-${Date.now().toString().slice(-4)}`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      productName: currentProduct.name,
      quantityServings: Number(multiplier.toFixed(1)),
      totalGrams: calcGrams,
      calories: calcCalories,
      sugar: calcSugar,
      fat: calcFat,
      saturatedFat: calcSatFat,
      protein: calcProtein,
      sodium: calcSodium
    };

    const updated = [newEntry, ...logEntries];
    saveLog(updated);
    showToast('success', 'Logged to Daily Tracker', `${calcCalories} kcal and ${calcSugar}g sugar recorded.`);
  };

  // Remove entry from log
  const handleDeleteEntry = (id: string) => {
    const updated = logEntries.filter((item) => item.id !== id);
    saveLog(updated);
    showToast('info', 'Entry Removed', 'Daily totals updated.');
  };

  // Clear entire daily log
  const handleClearLog = () => {
    saveLog([]);
    showToast('info', 'Daily Log Cleared', 'Intake totals reset for today.');
  };

  // Cumulative Totals Calculation
  const totalCalories = logEntries.reduce((sum, item) => sum + item.calories, 0);
  const totalSugar = Number(logEntries.reduce((sum, item) => sum + item.sugar, 0).toFixed(1));
  const totalFat = Number(logEntries.reduce((sum, item) => sum + item.fat, 0).toFixed(1));
  const totalSatFat = Number(logEntries.reduce((sum, item) => sum + item.saturatedFat, 0).toFixed(1));
  const totalProtein = Number(logEntries.reduce((sum, item) => sum + item.protein, 0).toFixed(1));
  const totalSodium = logEntries.reduce((sum, item) => sum + item.sodium, 0);

  // ICMR / WHO Daily Recommended Allowances (RDA)
  const RDA = {
    calories: 2000,
    sugar: 25, // grams max added/free sugar
    saturatedFat: 20, // grams max
    sodium: 2000, // mg max
    protein: 55 // grams recommended
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Header */}
      <PageHeader
        category="Food Consumption &amp; Nutrition Intelligence"
        title="Food Intake &amp; Cumulative Nutrition Tracker"
        subtitle="Enter the quantity or servings of packaged food you consumed. LabelSure AI calculates your intake against product packaging data and maintains your cumulative daily nutritional summary."
      />

      {/* Main Grid: Intake Calculator (Left) + Cumulative Dashboard (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Column: Log Consumption of Active Product (5 cols) */}
        <div className="lg:col-span-5 space-y-5">
          <div className="bg-white rounded-xl shadow-xs border border-slate-200 p-6 space-y-5">
            <div className="border-b border-slate-100 pb-3">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Log Consumption For
              </span>
              <h3 className="text-sm font-bold text-slate-900 mt-0.5">
                {currentProduct.name}
              </h3>
              <p className="text-xs text-slate-500">
                Packaging Base Serving: {nut.servingSize}
              </p>
            </div>

            {/* Serving Size Selector */}
            <div className="space-y-3">
              <div className="flex rounded-lg bg-slate-100 p-1 text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => setPortionMode('servings')}
                  className={`flex-1 py-1.5 rounded-md transition cursor-pointer ${
                    portionMode === 'servings' ? 'bg-white text-slate-900 shadow-xs font-bold' : 'text-slate-600'
                  }`}
                >
                  By Servings
                </button>
                <button
                  type="button"
                  onClick={() => setPortionMode('grams')}
                  className={`flex-1 py-1.5 rounded-md transition cursor-pointer ${
                    portionMode === 'grams' ? 'bg-white text-slate-900 shadow-xs font-bold' : 'text-slate-600'
                  }`}
                >
                  By Custom Grams
                </button>
              </div>

              {portionMode === 'servings' ? (
                <div>
                  <div className="flex items-center justify-between mb-1.5 text-xs font-semibold text-slate-700">
                    <span>Quantity Consumed:</span>
                    <span className="font-mono font-bold text-indigo-600 text-sm">
                      {servings} {servings === 1 ? 'Serving' : 'Servings'} (~{calcGrams}g)
                    </span>
                  </div>

                  <div className="grid grid-cols-4 gap-2">
                    {[0.5, 1, 1.5, 2].map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setServings(s)}
                        className={`py-2 rounded-lg text-xs font-bold border transition cursor-pointer ${
                          servings === s
                            ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        {s}x
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div>
                  <div className="flex items-center justify-between mb-1 text-xs font-semibold text-slate-700">
                    <span>Weight Consumed (grams):</span>
                    <span className="font-mono font-bold text-indigo-600">{customGrams} g</span>
                  </div>
                  <input
                    type="range"
                    min="10"
                    max="300"
                    step="5"
                    value={customGrams}
                    onChange={(e) => setCustomGrams(Number(e.target.value))}
                    className="w-full accent-indigo-600 cursor-pointer"
                  />
                </div>
              )}
            </div>

            {/* Calculated Intake Breakdown for This Consumption */}
            <div className="p-4 bg-indigo-50/60 rounded-xl border border-indigo-200 space-y-3">
              <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-900 block">
                Calculated Intake From This Portion ({calcGrams}g)
              </span>

              <div className="grid grid-cols-3 gap-2 text-center text-xs">
                <div className="p-2 bg-white rounded-lg shadow-2xs border border-indigo-100">
                  <span className="text-[10px] text-slate-500 uppercase font-bold block">Calories</span>
                  <span className="text-base font-black font-mono text-indigo-950">{calcCalories}</span>
                  <span className="text-[10px] text-slate-400 block">kcal</span>
                </div>

                <div className="p-2 bg-white rounded-lg shadow-2xs border border-indigo-100">
                  <span className="text-[10px] text-slate-500 uppercase font-bold block">Sugar</span>
                  <span className="text-base font-black font-mono text-rose-700">{calcSugar}g</span>
                  <span className="text-[10px] text-rose-500 block">Sugar</span>
                </div>

                <div className="p-2 bg-white rounded-lg shadow-2xs border border-indigo-100">
                  <span className="text-[10px] text-slate-500 uppercase font-bold block">Sodium</span>
                  <span className="text-base font-black font-mono text-amber-800">{calcSodium}mg</span>
                  <span className="text-[10px] text-amber-600 block">Salt</span>
                </div>
              </div>

              <div className="flex justify-between text-[11px] text-slate-600 px-1 pt-1 border-t border-indigo-200/60">
                <span>Fat: <strong>{calcFat}g</strong> (Sat: <strong>{calcSatFat}g</strong>)</span>
                <span>Protein: <strong>{calcProtein}g</strong></span>
              </div>
            </div>

            {/* Log Intake Button */}
            <button
              type="button"
              onClick={handleLogIntake}
              className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-2.5 px-4 rounded-lg text-xs flex items-center justify-center space-x-2 shadow-md shadow-indigo-600/30 transition cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              <span>Record &amp; Add To Cumulative Log</span>
            </button>
          </div>
        </div>

        {/* Right Column: Cumulative Summary & Daily Log (7 cols) */}
        <div className="lg:col-span-7 space-y-5">
          
          {/* Cumulative Progress Card */}
          <div className="bg-white rounded-xl shadow-xs border border-slate-200 p-6 space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-sm font-bold text-slate-900 flex items-center space-x-2">
                  <Flame className="h-4 w-4 text-amber-500" />
                  <span>Cumulative Daily Nutrition Summary</span>
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Sum of tracked packaged products consumed today vs. WHO / ICMR RDA Limits
                </p>
              </div>

              {logEntries.length > 0 && (
                <button
                  type="button"
                  onClick={handleClearLog}
                  className="text-xs text-rose-600 hover:text-rose-700 font-semibold cursor-pointer"
                >
                  Clear Today&apos;s Log
                </button>
              )}
            </div>

            {/* Cumulative Progress Bars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* Calories */}
              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-1.5">
                <div className="flex justify-between text-xs">
                  <span className="font-bold text-slate-700">Total Energy</span>
                  <span className="font-mono font-bold text-slate-900">{totalCalories} / {RDA.calories} kcal</span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-2.5 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      totalCalories > RDA.calories ? 'bg-rose-500' : 'bg-emerald-500'
                    }`}
                    style={{ width: `${Math.min((totalCalories / RDA.calories) * 100, 100)}%` }}
                  />
                </div>
                <span className="text-[10px] text-slate-400 block text-right font-mono">
                  {Math.round((totalCalories / RDA.calories) * 100)}% of daily guideline
                </span>
              </div>

              {/* Added / Total Sugar */}
              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-1.5">
                <div className="flex justify-between text-xs">
                  <span className="font-bold text-slate-700">Daily Sugar</span>
                  <span className={`font-mono font-bold ${totalSugar > RDA.sugar ? 'text-rose-600' : 'text-slate-900'}`}>
                    {totalSugar} / {RDA.sugar} g max
                  </span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-2.5 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      totalSugar > RDA.sugar ? 'bg-rose-500' : 'bg-amber-500'
                    }`}
                    style={{ width: `${Math.min((totalSugar / RDA.sugar) * 100, 100)}%` }}
                  />
                </div>
                <span className="text-[10px] text-slate-400 block text-right font-mono">
                  {Math.round((totalSugar / RDA.sugar) * 100)}% of max safe limit
                </span>
              </div>

              {/* Sodium */}
              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-1.5">
                <div className="flex justify-between text-xs">
                  <span className="font-bold text-slate-700">Sodium (Salt)</span>
                  <span className={`font-mono font-bold ${totalSodium > RDA.sodium ? 'text-rose-600' : 'text-slate-900'}`}>
                    {totalSodium} / {RDA.sodium} mg max
                  </span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-2.5 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      totalSodium > RDA.sodium ? 'bg-rose-500' : 'bg-blue-500'
                    }`}
                    style={{ width: `${Math.min((totalSodium / RDA.sodium) * 100, 100)}%` }}
                  />
                </div>
                <span className="text-[10px] text-slate-400 block text-right font-mono">
                  {Math.round((totalSodium / RDA.sodium) * 100)}% of maximum safe salt
                </span>
              </div>

              {/* Protein */}
              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-1.5">
                <div className="flex justify-between text-xs">
                  <span className="font-bold text-slate-700">Protein</span>
                  <span className="font-mono font-bold text-slate-900">{totalProtein} / {RDA.protein} g</span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-2.5 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-indigo-500 transition-all duration-500"
                    style={{ width: `${Math.min((totalProtein / RDA.protein) * 100, 100)}%` }}
                  />
                </div>
                <span className="text-[10px] text-slate-400 block text-right font-mono">
                  {Math.round((totalProtein / RDA.protein) * 100)}% of daily requirement
                </span>
              </div>

            </div>
          </div>

          {/* Cumulative Log Entries Table */}
          <div className="bg-white rounded-xl shadow-xs border border-slate-200 p-6 space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center space-x-1.5">
                <Clock className="h-4 w-4 text-slate-500" />
                <span>Today&apos;s Tracked Packaged Foods ({logEntries.length})</span>
              </h4>
            </div>

            {logEntries.length > 0 ? (
              <div className="divide-y divide-slate-100 text-xs">
                {logEntries.map((item) => (
                  <div key={item.id} className="py-3 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="font-bold text-slate-900 truncate">{item.productName}</p>
                      <p className="text-[11px] text-slate-500">
                        {item.quantityServings}x serving ({item.totalGrams}g) • Logged at {item.timestamp}
                      </p>
                    </div>

                    <div className="flex items-center space-x-4 shrink-0">
                      <div className="text-right">
                        <span className="font-mono font-bold text-slate-900 block">{item.calories} kcal</span>
                        <span className="text-[10px] text-slate-500 block">
                          Sugar: {item.sugar}g • Na: {item.sodium}mg
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleDeleteEntry(item.id)}
                        className="p-1 text-slate-400 hover:text-rose-600 transition cursor-pointer"
                        title="Remove entry"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-slate-400 space-y-2">
                <UtensilsCrossed className="h-8 w-8 mx-auto text-slate-300" />
                <p className="text-xs font-semibold">No food items tracked yet today.</p>
                <p className="text-[11px] text-slate-400">
                  Select a quantity from the left panel and click &quot;Record &amp; Add To Cumulative Log&quot;.
                </p>
              </div>
            )}
          </div>

        </div>

      </div>

    </div>
  );
};
