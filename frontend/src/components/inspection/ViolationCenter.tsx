import React, { useState } from 'react';
import { 
  AlertTriangle, 
  AlertCircle, 
  HelpCircle, 
  CheckCircle2, 
  ArrowRight, 
  Search, 
  ShieldAlert, 
  Crosshair,
  Sliders
} from 'lucide-react';
import { Violation, SeverityLevel } from '../../types';

interface ViolationCenterProps {
  violations: Violation[];
  onHighlightEvidence: (boxId?: string) => void;
  onOpenReviewModal: (violation?: Violation) => void;
}

export const ViolationCenter: React.FC<ViolationCenterProps> = ({
  violations,
  onHighlightEvidence,
  onOpenReviewModal
}) => {
  const [expandedViolationId, setExpandedViolationId] = useState<string | null>(
    violations.length > 0 ? violations[0].id : null
  );

  const getSeverityBadge = (sev: SeverityLevel) => {
    switch (sev) {
      case 'HIGH':
        return (
          <span className="bg-rose-100 text-rose-800 border border-rose-300 px-2 py-0.5 rounded text-[10px] font-bold tracking-wider uppercase flex items-center space-x-1">
            <span className="h-1.5 w-1.5 rounded-full bg-rose-600 animate-ping"></span>
            <span>HIGH SEVERITY</span>
          </span>
        );
      case 'MEDIUM':
        return (
          <span className="bg-amber-100 text-amber-800 border border-amber-300 px-2 py-0.5 rounded text-[10px] font-bold tracking-wider uppercase">
            MEDIUM SEVERITY
          </span>
        );
      case 'LOW':
        return (
          <span className="bg-blue-100 text-blue-800 border border-blue-300 px-2 py-0.5 rounded text-[10px] font-bold tracking-wider uppercase">
            LOW / SCREENING
          </span>
        );
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 space-y-4">
      {/* Title & Count */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
        <div className="flex items-center space-x-2">
          <ShieldAlert className={`h-5 w-5 ${violations.length > 0 ? 'text-rose-600' : 'text-emerald-600'}`} />
          <div>
            <h3 className="text-sm font-bold text-slate-900">
              Statutory Violation Center
            </h3>
            <p className="text-[11px] text-slate-500">
              Rule engine discrepancies against Legal Metrology Rules, 2011
            </p>
          </div>
        </div>
        <span className={`px-2.5 py-1 rounded-full text-xs font-bold border ${
          violations.length === 0
            ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
            : 'bg-rose-50 text-rose-800 border-rose-200'
        }`}>
          {violations.length} Potential Issues
        </span>
      </div>

      {/* No Violations State */}
      {violations.length === 0 ? (
        <div className="p-6 text-center bg-emerald-50/50 border border-emerald-200/80 rounded-xl space-y-2">
          <CheckCircle2 className="h-8 w-8 text-emerald-600 mx-auto" />
          <h4 className="text-sm font-bold text-slate-900">Zero Statutory Violations Detected</h4>
          <p className="text-xs text-slate-600 max-w-md mx-auto">
            Package satisfies all evaluated Legal Metrology provisions including MRP, Net Quantity units, manufacturing date, and consumer grievance contact details.
          </p>
        </div>
      ) : (
        /* Violation List with Explainable AI */
        <div className="space-y-3">
          {violations.map((violation) => {
            const isExpanded = expandedViolationId === violation.id;

            return (
              <div
                key={violation.id}
                className={`border rounded-lg transition overflow-hidden ${
                  isExpanded
                    ? 'border-rose-400 bg-rose-50/20 ring-1 ring-rose-400/20'
                    : 'border-slate-200 hover:border-slate-300 bg-white'
                }`}
              >
                {/* Header Summary */}
                <div
                  onClick={() => setExpandedViolationId(isExpanded ? null : violation.id)}
                  className="p-3.5 flex items-start justify-between cursor-pointer select-none"
                >
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2">
                      {getSeverityBadge(violation.severity)}
                      <span className="text-xs font-mono font-bold text-slate-700">
                        {violation.statutoryClause}
                      </span>
                    </div>
                    <h4 className="text-xs font-bold text-slate-900 leading-snug">
                      {violation.title}
                    </h4>
                  </div>

                  <span className="text-[11px] font-bold text-blue-600 hover:text-blue-700">
                    {isExpanded ? 'Hide' : 'Explain Why'}
                  </span>
                </div>

                {/* Explainable AI Deep Dive (Section 16) */}
                {isExpanded && (
                  <div className="px-3.5 pb-4 pt-1 space-y-3 border-t border-rose-100 text-xs">
                    
                    {/* Why was this flagged? */}
                    <div className="bg-white p-3 rounded-md border border-slate-200 space-y-1">
                      <div className="flex items-center space-x-1.5 text-slate-800 font-bold">
                        <HelpCircle className="h-4 w-4 text-rose-600 shrink-0" />
                        <span>WHY WAS THIS FLAGGED?</span>
                      </div>
                      <p className="text-slate-600 leading-relaxed text-[11px]">
                        {violation.explanation}
                      </p>
                    </div>

                    {/* Detected Evidence & Confidence */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
                      <div className="bg-slate-50 p-2.5 rounded border border-slate-200">
                        <span className="font-semibold text-slate-500 block">Detected Evidence:</span>
                        <p className="text-slate-800 font-mono mt-0.5">{violation.detectedEvidence}</p>
                      </div>

                      <div className="bg-slate-50 p-2.5 rounded border border-slate-200">
                        <span className="font-semibold text-slate-500 block">AI Screening Confidence:</span>
                        <div className="flex items-center space-x-2 mt-0.5">
                          <span className="font-bold text-slate-900 font-mono text-sm">
                            {violation.confidence.toFixed(1)}%
                          </span>
                          <span className="text-[10px] text-slate-400">(Multimodal Vision Model)</span>
                        </div>
                      </div>
                    </div>

                    {/* Actionable Inspector Recommendation */}
                    <div className="bg-blue-50/60 p-2.5 rounded border border-blue-200">
                      <span className="font-bold text-blue-900 block text-[11px]">
                        Recommended Officer Action:
                      </span>
                      <p className="text-blue-800 mt-0.5 text-[11px]">
                        {violation.recommendedAction}
                      </p>
                    </div>

                    {/* Actions: Highlight on Package & Review */}
                    <div className="flex items-center justify-between pt-1">
                      <button
                        type="button"
                        onClick={() => onHighlightEvidence(violation.boundingBoxId)}
                        className="flex items-center space-x-1 text-slate-700 hover:text-blue-600 text-[11px] font-semibold bg-white border border-slate-300 hover:border-blue-400 px-2.5 py-1.5 rounded transition"
                      >
                        <Crosshair className="h-3.5 w-3.5 text-blue-600" />
                        <span>Show Evidence on Package</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => onOpenReviewModal(violation)}
                        className="flex items-center space-x-1 text-white bg-slate-900 hover:bg-slate-800 text-[11px] font-semibold px-3 py-1.5 rounded transition"
                      >
                        <Sliders className="h-3.5 w-3.5" />
                        <span>Inspector Review</span>
                      </button>
                    </div>

                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

