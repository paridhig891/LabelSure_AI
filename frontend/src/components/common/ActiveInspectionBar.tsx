import React from 'react';
import { 
  FileSearch, 
  CheckCircle2, 
  AlertCircle, 
  AlertTriangle, 
  Scale, 
  FileText, 
  Layers, 
  Sliders, 
  ArrowRight,
  ChevronDown
} from 'lucide-react';
import { InspectionRecord } from '../../types';

interface ActiveInspectionBarProps {
  inspection: InspectionRecord;
  activeView: string;
  onNavigate: (view: string) => void;
  onOpenReportModal?: () => void;
  onOpenReviewModal?: () => void;
  allInspections?: InspectionRecord[];
  onSelectInspection?: (inspection: InspectionRecord) => void;
}

export const ActiveInspectionBar: React.FC<ActiveInspectionBarProps> = ({
  inspection,
  activeView,
  onNavigate,
  onOpenReportModal,
  onOpenReviewModal,
  allInspections,
  onSelectInspection
}) => {
  const [showSwitchDropdown, setShowSwitchDropdown] = React.useState(false);

  const getStatusBadge = () => {
    switch (inspection.status) {
      case 'COMPLIANT':
        return (
          <span className="inline-flex items-center space-x-1 bg-emerald-50 text-emerald-800 border border-emerald-300 px-2.5 py-0.5 rounded text-xs font-bold">
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
            <span>COMPLIANT ({inspection.overallScore}%)</span>
          </span>
        );
      case 'POTENTIAL_VIOLATIONS':
        return (
          <span className="inline-flex items-center space-x-1 bg-rose-50 text-rose-800 border border-rose-300 px-2.5 py-0.5 rounded text-xs font-bold">
            <AlertCircle className="h-3.5 w-3.5 text-rose-600" />
            <span>VIOLATIONS ({inspection.overallScore}%)</span>
          </span>
        );
      case 'REQUIRES_REVIEW':
        return (
          <span className="inline-flex items-center space-x-1 bg-amber-50 text-amber-800 border border-amber-300 px-2.5 py-0.5 rounded text-xs font-bold">
            <AlertTriangle className="h-3.5 w-3.5 text-amber-600" />
            <span>REVIEW NEEDED ({inspection.overallScore}%)</span>
          </span>
        );
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-xs border border-slate-200 p-3 sm:p-4 mb-6 transition">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        
        {/* Commodity Identification & Switcher */}
        <div className="flex items-center space-x-3">
          <div className="h-10 w-10 rounded-lg bg-slate-900 text-white flex items-center justify-center font-mono font-bold text-xs shrink-0 border border-slate-700">
            {inspection.product.claimedNetWeight || 'PCR'}
          </div>

          <div className="space-y-0.5 relative">
            <div className="flex items-center space-x-2">
              <span className="font-mono text-xs font-bold text-blue-600">{inspection.id}</span>
              <span className="text-slate-300">•</span>
              <span className="text-[11px] text-slate-500 font-medium">{inspection.product.category}</span>
              {getStatusBadge()}
            </div>

            <div className="flex items-center space-x-2">
              <h2 className="text-sm font-bold text-slate-900 truncate max-w-sm sm:max-w-md">
                {inspection.product.name}
              </h2>
              
              {allInspections && allInspections.length > 1 && onSelectInspection && (
                <div className="relative">
                  <button
                    onClick={() => setShowSwitchDropdown(!showSwitchDropdown)}
                    className="p-1 hover:bg-slate-100 rounded text-slate-400 hover:text-slate-700 transition"
                    title="Switch Active Commodity Inspection"
                  >
                    <ChevronDown className="h-3.5 w-3.5" />
                  </button>

                  {showSwitchDropdown && (
                    <div 
                      className="absolute left-0 mt-1 w-72 bg-white rounded-lg shadow-xl border border-slate-200 py-1 z-50 text-xs"
                      onMouseLeave={() => setShowSwitchDropdown(false)}
                    >
                      <div className="px-3 py-1.5 border-b border-slate-100 font-bold text-slate-500 text-[10px] uppercase">
                        Switch Active Package Sample:
                      </div>
                      {allInspections.map((insp) => (
                        <button
                          key={insp.id}
                          onClick={() => {
                            onSelectInspection(insp);
                            setShowSwitchDropdown(false);
                          }}
                          className={`w-full text-left px-3 py-2 hover:bg-slate-50 flex items-center justify-between transition ${
                            insp.id === inspection.id ? 'bg-blue-50 font-bold text-blue-700' : 'text-slate-700'
                          }`}
                        >
                          <div className="truncate mr-2">
                            <p className="truncate font-medium">{insp.product.name}</p>
                            <span className="text-[10px] text-slate-400 font-mono">{insp.id}</span>
                          </div>
                          <span className="text-[10px] font-mono shrink-0">{insp.overallScore}%</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Step Tabs: Extraction -> Compliance Results -> Evidence Review */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center bg-slate-100 p-1 rounded-lg border border-slate-200 text-xs font-semibold">
            <button
              onClick={() => onNavigate('extraction')}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-md transition ${
                activeView === 'extraction'
                  ? 'bg-white text-blue-700 shadow-xs font-bold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <FileSearch className="h-3.5 w-3.5" />
              <span>1. Extraction &amp; Analysis</span>
            </button>

            <button
              onClick={() => onNavigate('compliance-results')}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-md transition ${
                activeView === 'compliance-results'
                  ? 'bg-white text-blue-700 shadow-xs font-bold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Scale className="h-3.5 w-3.5" />
              <span>2. Compliance Results</span>
            </button>

            <button
              onClick={() => onNavigate('evidence-review')}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-md transition ${
                activeView === 'evidence-review'
                  ? 'bg-white text-blue-700 shadow-xs font-bold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Layers className="h-3.5 w-3.5" />
              <span>3. Evidence Review</span>
            </button>
          </div>

          {/* Quick Report & Review Actions */}
          <div className="flex items-center space-x-2">
            {onOpenReviewModal && (
              <button
                onClick={onOpenReviewModal}
                className="flex items-center space-x-1 bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 px-3 py-1.5 rounded-lg text-xs font-semibold shadow-2xs transition"
              >
                <Sliders className="h-3.5 w-3.5 text-slate-500" />
                <span className="hidden sm:inline">Inspector Review</span>
              </button>
            )}

            {onOpenReportModal && (
              <button
                onClick={onOpenReportModal}
                className="flex items-center space-x-1 bg-slate-900 hover:bg-slate-800 text-white px-3 py-1.5 rounded-lg text-xs font-semibold shadow-2xs transition"
              >
                <FileText className="h-3.5 w-3.5 text-blue-400" />
                <span className="hidden sm:inline">Official Certificate</span>
              </button>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

