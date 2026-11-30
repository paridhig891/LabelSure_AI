import React from 'react';
import { 
  Scale, 
  CheckCircle2, 
  AlertCircle, 
  AlertTriangle, 
  ArrowRight, 
  ShieldCheck, 
  FileText, 
  Sliders, 
  Info,
  HelpCircle,
  ExternalLink
} from 'lucide-react';
import { InspectionRecord, Violation } from '../../types';
import { PageHeader } from '../common/PageHeader';
import { ActiveInspectionBar } from '../common/ActiveInspectionBar';
import { ComplianceScoreCard } from './ComplianceScoreCard';
import { ViolationCenter } from './ViolationCenter';

interface ComplianceResultsViewProps {
  inspection: InspectionRecord;
  onNavigate: (view: string) => void;
  onOpenReportModal: () => void;
  onOpenReviewModal: (violation?: Violation) => void;
  allInspections: InspectionRecord[];
  onSelectInspection: (inspection: InspectionRecord) => void;
}

export const ComplianceResultsView: React.FC<ComplianceResultsViewProps> = ({
  inspection,
  onNavigate,
  onOpenReportModal,
  onOpenReviewModal,
  allInspections,
  onSelectInspection
}) => {
  const compliantDeclarations = inspection.declarations.filter((d) => d.status === 'PASS');
  const reviewDeclarations = inspection.declarations.filter((d) => d.status === 'REVIEW');

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Page Header */}
      <PageHeader
        category="Statutory Rule Evaluation"
        title="Compliance Screening Results"
        subtitle="Deterministic rule evaluation of extracted package declarations against Legal Metrology (Packaged Commodities) Rules, 2011 (v2026.1)."
        actions={
          <button
            onClick={() => onNavigate('evidence-review')}
            className="flex items-center space-x-1.5 bg-blue-600 hover:bg-blue-700 text-white font-bold px-4 py-2 rounded-lg text-xs shadow-sm transition"
          >
            <span>Inspect Evidence on Label</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        }
        breadcrumbs={[
          { label: 'Inspections', onClick: () => onNavigate('history') },
          { label: inspection.id },
          { label: 'Compliance Results' }
        ]}
      />

      {/* Active Commodity Context Bar */}
      <ActiveInspectionBar
        inspection={inspection}
        activeView="compliance-results"
        onNavigate={onNavigate}
        onOpenReportModal={onOpenReportModal}
        onOpenReviewModal={() => onOpenReviewModal()}
        allInspections={allInspections}
        onSelectInspection={onSelectInspection}
      />

      {/* Top Grid: Compliance Score Card & Findings Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Score & Breakdown (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <ComplianceScoreCard
            score={inspection.overallScore}
            status={inspection.status}
            breakdown={inspection.scoreBreakdown}
            ruleVersion={inspection.ruleEngineVersion}
          />

          {/* Quick Summary Counts Card */}
          <div className="bg-white rounded-xl shadow-xs border border-slate-200 p-4 space-y-2 text-xs">
            <h4 className="font-bold text-slate-900 uppercase text-[10px] tracking-wider text-slate-500">
              Statutory Findings Audit
            </h4>
            <div className="space-y-1.5 pt-1">
              <div className="flex items-center justify-between text-slate-700">
                <span className="flex items-center space-x-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                  <span>Compliant Declarations Passed:</span>
                </span>
                <span className="font-mono font-bold text-emerald-700">{compliantDeclarations.length}</span>
              </div>
              <div className="flex items-center justify-between text-slate-700">
                <span className="flex items-center space-x-1.5">
                  <AlertCircle className="h-3.5 w-3.5 text-rose-600" />
                  <span>Potential Violations Flagged:</span>
                </span>
                <span className="font-mono font-bold text-rose-700">{inspection.violations.length}</span>
              </div>
              <div className="flex items-center justify-between text-slate-700">
                <span className="flex items-center space-x-1.5">
                  <AlertTriangle className="h-3.5 w-3.5 text-amber-600" />
                  <span>Items Requiring Manual Verification:</span>
                </span>
                <span className="font-mono font-bold text-amber-700">{reviewDeclarations.length}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Explainable Violation Center (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          <ViolationCenter
            violations={inspection.violations}
            onHighlightEvidence={(boxId) => {
              onNavigate('evidence-review');
            }}
            onOpenReviewModal={(v) => onOpenReviewModal(v)}
          />

          {/* Compliant Declarations List */}
          <div className="bg-white rounded-xl shadow-xs border border-slate-200 p-5 space-y-3">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                <h4 className="text-xs font-bold text-slate-900">
                  Compliant Declarations Passed ({compliantDeclarations.length})
                </h4>
              </div>
              <span className="text-[10px] text-slate-400 font-mono">PCR 2011 Verified</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              {compliantDeclarations.map((d) => (
                <div key={d.id} className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg">
                  <div className="flex justify-between text-[11px]">
                    <span className="font-bold text-slate-800">{d.field}</span>
                    <span className="font-mono text-slate-400 text-[10px]">{d.statutoryRule}</span>
                  </div>
                  <p className="font-mono text-slate-600 text-[11px] truncate mt-0.5">
                    {d.detectedValue}
                  </p>
                  <span className="text-[10px] text-emerald-600 font-semibold mt-1 inline-block">
                    ✓ Verified ({d.confidence.toFixed(0)}% confidence)
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>

      {/* Next Step Banner */}
      <div className="flex items-center justify-between bg-slate-900 text-white rounded-xl p-5 border border-slate-800">
        <div>
          <h4 className="text-sm font-bold">Inspect Findings on Original Packaging Evidence</h4>
          <p className="text-xs text-slate-400 mt-0.5">
            Use the split-screen evidence reviewer to inspect overlaid bounding boxes, zoom into text lines, and sign off as authorized officer.
          </p>
        </div>
        <button
          onClick={() => onNavigate('evidence-review')}
          className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white font-bold px-4 py-2.5 rounded-lg text-xs shadow-sm transition"
        >
          <span>Open Split-Screen Evidence Review</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};

