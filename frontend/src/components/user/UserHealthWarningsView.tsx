import React from 'react';
import { 
  HeartPulse, 
  AlertTriangle, 
  ShieldAlert, 
  AlertCircle, 
  CheckCircle2, 
  Info, 
  ArrowRight,
  Flame,
  Scale,
  Sparkles
} from 'lucide-react';
import { UserFoodProduct } from '../../types';
import { PageHeader } from '../common/PageHeader';

interface UserHealthWarningsViewProps {
  currentProduct: UserFoodProduct;
  onNavigate: (view: string) => void;
}

export const UserHealthWarningsView: React.FC<UserHealthWarningsViewProps> = ({
  currentProduct,
  onNavigate
}) => {
  const nut = currentProduct.nutrition;

  // Nutritional thresholds based on WHO & ICMR guidelines
  // High Sugar: > 10g per 100g (or > 10g per serving)
  // High Sodium: > 400mg per 100g
  // High Sat Fat: > 5g per 100g
  const isHighSugar = nut.totalSugar >= 10;
  const isHighSodium = nut.sodium >= 400;
  const isHighSatFat = nut.saturatedFat >= 4.0;
  const isHighCalories = nut.calories >= 250;

  // Front of pack Traffic light ratings
  const trafficLightBadges = [
    {
      nutrient: 'Calories / Energy',
      value: `${nut.calories} kcal`,
      serving: nut.servingSize,
      status: isHighCalories ? 'HIGH' : nut.calories > 120 ? 'MEDIUM' : 'LOW',
      percentDaily: Math.round((nut.calories / 2000) * 100),
      color: isHighCalories ? 'bg-rose-500' : nut.calories > 120 ? 'bg-amber-500' : 'bg-emerald-500',
      textColor: isHighCalories ? 'text-rose-700' : nut.calories > 120 ? 'text-amber-700' : 'text-emerald-700',
      borderColor: isHighCalories ? 'border-rose-300' : nut.calories > 120 ? 'border-amber-300' : 'border-emerald-300',
      bgLight: isHighCalories ? 'bg-rose-50' : nut.calories > 120 ? 'bg-amber-50' : 'bg-emerald-50',
      icon: Flame
    },
    {
      nutrient: 'Total Sugar',
      value: `${nut.totalSugar} g`,
      subValue: `Added: ${nut.addedSugar}g`,
      status: isHighSugar ? 'HIGH' : nut.totalSugar > 5 ? 'MEDIUM' : 'LOW',
      percentDaily: Math.round((nut.totalSugar / 25) * 100),
      color: isHighSugar ? 'bg-rose-500' : nut.totalSugar > 5 ? 'bg-amber-500' : 'bg-emerald-500',
      textColor: isHighSugar ? 'text-rose-700' : nut.totalSugar > 5 ? 'text-amber-700' : 'text-emerald-700',
      borderColor: isHighSugar ? 'border-rose-300' : nut.totalSugar > 5 ? 'border-amber-300' : 'border-emerald-300',
      bgLight: isHighSugar ? 'bg-rose-50' : nut.totalSugar > 5 ? 'bg-amber-50' : 'bg-emerald-50',
      icon: AlertCircle
    },
    {
      nutrient: 'Saturated Fat',
      value: `${nut.saturatedFat} g`,
      subValue: `Trans: ${nut.transFat}g`,
      status: isHighSatFat ? 'HIGH' : nut.saturatedFat > 2 ? 'MEDIUM' : 'LOW',
      percentDaily: Math.round((nut.saturatedFat / 20) * 100),
      color: isHighSatFat ? 'bg-rose-500' : nut.saturatedFat > 2 ? 'bg-amber-500' : 'bg-emerald-500',
      textColor: isHighSatFat ? 'text-rose-700' : nut.saturatedFat > 2 ? 'text-amber-700' : 'text-emerald-700',
      borderColor: isHighSatFat ? 'border-rose-300' : nut.saturatedFat > 2 ? 'border-amber-300' : 'border-emerald-300',
      bgLight: isHighSatFat ? 'bg-rose-50' : nut.saturatedFat > 2 ? 'bg-amber-50' : 'bg-emerald-50',
      icon: ShieldAlert
    },
    {
      nutrient: 'Sodium / Salt',
      value: `${nut.sodium} mg`,
      subValue: `Salt approx: ${((nut.sodium * 2.5) / 1000).toFixed(1)}g`,
      status: isHighSodium ? 'HIGH' : nut.sodium > 200 ? 'MEDIUM' : 'LOW',
      percentDaily: Math.round((nut.sodium / 2000) * 100),
      color: isHighSodium ? 'bg-rose-500' : nut.sodium > 200 ? 'bg-amber-500' : 'bg-emerald-500',
      textColor: isHighSodium ? 'text-rose-700' : nut.sodium > 200 ? 'text-amber-700' : 'text-emerald-700',
      borderColor: isHighSodium ? 'border-rose-300' : nut.sodium > 200 ? 'border-amber-300' : 'border-emerald-300',
      bgLight: isHighSodium ? 'bg-rose-50' : nut.sodium > 200 ? 'bg-amber-50' : 'bg-emerald-50',
      icon: HeartPulse
    }
  ];

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Header */}
      <PageHeader
        category="Nutritional Risk Assessment"
        title="Health Warnings &amp; Nutritional Concerns"
        subtitle="Automatic detection of critical nutritional thresholds (High Added Sugar, High Sodium, Saturated Fats) based on WHO, FSSAI, and ICMR front-of-pack health guidelines."
        actions={
          <button
            onClick={() => onNavigate('user-recommendations')}
            className="flex items-center space-x-1.5 bg-blue-600 hover:bg-blue-700 text-white px-3.5 py-2 rounded-lg text-xs font-bold transition shadow-xs cursor-pointer"
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Find Healthier Alternatives</span>
          </button>
        }
      />

      {/* Product Banner */}
      <div className="bg-white rounded-xl shadow-xs border border-slate-200 p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-[10px] uppercase font-bold text-slate-400">Nutritional Health Radar</span>
          <h2 className="text-base font-bold text-slate-900 mt-0.5">{currentProduct.name}</h2>
          <p className="text-xs text-slate-500">
            Standard Serving Size: <span className="font-semibold text-slate-800">{nut.servingSize}</span>
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <span className={`px-3 py-1.5 rounded-lg text-xs font-bold border ${
            currentProduct.healthAlerts.length > 0
              ? 'bg-rose-50 text-rose-800 border-rose-300'
              : 'bg-emerald-50 text-emerald-800 border-emerald-300'
          }`}>
            {currentProduct.healthAlerts.length > 0
              ? `⚠️ ${currentProduct.healthAlerts.length} Critical Health Concerns Detected`
              : '✅ Balanced Nutritional Profile'}
          </span>
        </div>
      </div>

      {/* Front-of-Pack Traffic Light Cards */}
      <div className="space-y-3">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">
          Front-of-Pack Traffic Light Indicators (Per Serving)
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {trafficLightBadges.map((badge, idx) => (
            <div
              key={idx}
              className={`p-5 rounded-2xl border ${badge.borderColor} ${badge.bgLight} shadow-xs space-y-3 relative overflow-hidden`}
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-800 uppercase tracking-tight">
                  {badge.nutrient}
                </span>
                <span className={`text-[10px] font-black px-2 py-0.5 rounded text-white ${badge.color}`}>
                  {badge.status}
                </span>
              </div>

              <div>
                <span className="text-2xl font-black font-mono text-slate-900 block leading-tight">
                  {badge.value}
                </span>
                {badge.subValue && (
                  <span className="text-[11px] text-slate-500 block mt-0.5">
                    {badge.subValue}
                  </span>
                )}
              </div>

              {/* Progress bar towards Daily Limit */}
              <div className="space-y-1 pt-1">
                <div className="flex justify-between text-[10px] font-semibold text-slate-600">
                  <span>% Daily Limit</span>
                  <span className={`font-mono font-bold ${badge.textColor}`}>{badge.percentDaily}%</span>
                </div>
                <div className="w-full bg-slate-200/80 rounded-full h-2 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${badge.color}`}
                    style={{ width: `${Math.min(badge.percentDaily, 100)}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* High-Risk Clinical & Nutritional Impact Warnings */}
      <div className="space-y-3">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600 flex items-center space-x-1.5">
          <AlertTriangle className="h-4 w-4 text-rose-600" />
          <span>Active Nutritional Concern Alerts</span>
        </h3>

        {currentProduct.healthAlerts.length > 0 ? (
          <div className="space-y-3">
            {currentProduct.healthAlerts.map((alert) => (
              <div
                key={alert.id}
                className="bg-white border-l-4 border-l-rose-500 border border-slate-200 rounded-xl p-5 shadow-xs space-y-2"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <div className="flex items-center space-x-2">
                    <span className="px-2 py-0.5 rounded bg-rose-100 text-rose-800 text-[10px] font-bold uppercase">
                      High {alert.nutrient}
                    </span>
                    <h4 className="text-sm font-bold text-slate-900">{alert.message}</h4>
                  </div>
                  <span className="font-mono text-xs font-bold text-rose-700 bg-rose-50 px-2 py-0.5 rounded border border-rose-200">
                    Detected: {alert.value} (Limit: {alert.threshold})
                  </span>
                </div>

                <div className="p-3 bg-slate-50 rounded-lg text-xs text-slate-700 leading-relaxed">
                  <p>
                    <strong className="text-slate-900">Clinical Impact &amp; Health Risk:</strong> {alert.healthImpact}
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-6 text-center text-emerald-900 space-y-2">
            <CheckCircle2 className="h-8 w-8 text-emerald-600 mx-auto" />
            <h4 className="font-bold text-sm">No High-Risk Nutritional Warnings Detected</h4>
            <p className="text-xs text-emerald-700 max-w-md mx-auto">
              This product adheres within recommended dietary limits for added sugars, sodium, and saturated fats per standard serving.
            </p>
          </div>
        )}
      </div>

      {/* WHO / ICMR Guideline Reference Card */}
      <div className="bg-slate-900 text-white rounded-xl p-5 border border-slate-800 space-y-3">
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center space-x-1.5">
          <Info className="h-4 w-4 text-blue-400" />
          <span>Statutory Dietary Benchmark Reference (ICMR / WHO)</span>
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-slate-300">
          <div className="p-3 bg-slate-800/80 rounded-lg border border-slate-700">
            <span className="text-[10px] text-slate-400 font-bold block uppercase">Maximum Added Sugar</span>
            <span className="text-base font-bold text-white block mt-0.5">25 grams / day</span>
            <span className="text-[10px] text-slate-400">Equivalent to approx. 6 teaspoons</span>
          </div>

          <div className="p-3 bg-slate-800/80 rounded-lg border border-slate-700">
            <span className="text-[10px] text-slate-400 font-bold block uppercase">Maximum Sodium</span>
            <span className="text-base font-bold text-white block mt-0.5">2000 mg / day</span>
            <span className="text-[10px] text-slate-400">Equivalent to approx. 5g (1 tsp) table salt</span>
          </div>

          <div className="p-3 bg-slate-800/80 rounded-lg border border-slate-700">
            <span className="text-[10px] text-slate-400 font-bold block uppercase">Maximum Saturated Fat</span>
            <span className="text-base font-bold text-white block mt-0.5">&lt; 10% daily calories</span>
            <span className="text-[10px] text-slate-400">Approx. 20g per 2000 kcal diet</span>
          </div>
        </div>
      </div>

    </div>
  );
};
