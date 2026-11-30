import React, { useState } from 'react';
import { 
  ArrowLeft, 
  FileText, 
  Sliders, 
  CheckCircle2, 
  AlertCircle, 
  AlertTriangle, 
  Layers, 
  Ruler, 
  FileCheck2,
  Calendar,
  Building2,
  Tag
} from 'lucide-react';
import { InspectionRecord, InspectorReview, Violation, DeclarationItem } from '../../types';
import { ImageEvidenceViewer } from './ImageEvidenceViewer';
import { ComplianceScoreCard } from './ComplianceScoreCard';
import { ViolationCenter } from './ViolationCenter';
import { DeclarationsTable } from './DeclarationsTable';
import { ReadabilityModule } from './ReadabilityModule';
import { ManualReviewModal } from './ManualReviewModal';
import { InspectionReportModal } from '../reports/InspectionReportModal';

interface InspectionDetailViewProps {
  inspection: InspectionRecord;
  onBack: () => void;
  onSaveReview: (review: InspectorReview) => void;
}

export const InspectionDetailView: React.FC<InspectionDetailViewProps> = ({
  inspection,
  onBack,
  onSaveReview
}) => {
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'overview' | 'declarations' | 'readability'>('overview');
  const [showReviewModal, setShowReviewModal] = useState<boolean>(false);
  const [showReportModal, setShowReportModal] = useState<boolean>(false);
  const [targetViolationForReview, setTargetViolationForReview] = useState<Violation | null>(null);

  const handleOpenReviewForViolation = (violation?: Violation) => {
    setTargetViolationForReview(violation || null);
    setShowReviewModal(true);
  };

  const handleHighlightEvidence = (boxId?: string) => {
    if (boxId) {
      setSelectedItemId(boxId);
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Top Breadcrumb & Actions Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div className="space-y-1">
          <div className="flex items-center space-x-2 text-xs">
            <button
              onClick={onBack}
              className="flex items-center space-x-1 text-slate-500 hover:text-blue-600 transition font-semibold"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Back to Inspections</span>
            </button>
            <span className="text-slate-300">/</span>
            <span className="font-mono text-slate-700 font-bold">{inspection.id}</span>
            <span className="text-slate-300">/</span>
            <span className="text-slate-500">{inspection.product.category}</span>
          </div>

          <div className="flex items-center space-x-3">
            <h1 className="text-xl font-bold text-slate-900">{inspection.product.name}</h1>
            <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${
              inspection.status === 'COMPLIANT'
                ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                : inspection.status === 'POTENTIAL_VIOLATIONS'
                ? 'bg-rose-50 text-rose-800 border-rose-300'
                : 'bg-amber-50 text-amber-800 border-amber-300'
            }`}>
              {inspection.status === 'COMPLIANT' ? 'COMPLIANT' : 
               inspection.status === 'POTENTIAL_VIOLATIONS' ? 'POTENTIAL VIOLATIONS' : 'REQUIRES REVIEW'}
            </span>
          </div>
        </div>

        {/* Primary Actions: Inspector Review & Generate Official Report */}
        <div className="flex items-center space-x-2.5">
          <button
            onClick={() => handleOpenReviewForViolation()}
            className="flex items-center space-x-1.5 bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 px-3.5 py-2 rounded-lg text-xs font-bold shadow-xs transition"
          >
            <Sliders className="h-4 w-4 text-slate-600" />
            <span>Inspector Review</span>
          </button>

          <button
            onClick={() => setShowReportModal(true)}
            className="flex items-center space-x-1.5 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-xs font-bold shadow-sm transition border border-blue-500"
          >
            <FileText className="h-4 w-4" />
            <span>Generate Official Report</span>
          </button>
        </div>
      </div>

      {/* Main Two-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Column (6 Cols): Product Image + AI Evidence Viewer */}
        <div className="lg:col-span-6 space-y-4 sticky top-20">
          <ImageEvidenceViewer
            imageUrl={inspection.imageUrl}
            declarations={inspection.declarations}
            violations={inspection.violations}
            selectedItemId={selectedItemId}
            onSelectItem={setSelectedItemId}
          />

          {/* Quick Package Meta Card */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-4 text-xs">
            <div className="grid grid-cols-3 gap-3">
              <div>
                <span className="text-[10px] text-slate-400 font-semibold block uppercase">Brand / Packer</span>
                <span className="font-semibold text-slate-800 truncate block mt-0.5">{inspection.product.brand}</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 font-semibold block uppercase">Batch Code</span>
                <span className="font-mono font-semibold text-slate-800 block mt-0.5">{inspection.product.batchNumber || 'N/A'}</span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 font-semibold block uppercase">Processing Speed</span>
                <span className="font-mono font-semibold text-blue-600 block mt-0.5">{(inspection.processingTimeMs / 1000).toFixed(2)}s</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column (6 Cols): Tabs & Analysis Panels */}
        <div className="lg:col-span-6 space-y-4">
          
          {/* Navigation Tabs */}
          <div className="flex items-center bg-slate-100 p-1 rounded-lg border border-slate-200 text-xs font-semibold">
            <button
              onClick={() => setActiveTab('overview')}
              className={`flex-1 py-2 text-center rounded-md transition ${
                activeTab === 'overview'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Overview &amp; Violations ({inspection.violations.length})
            </button>
            <button
              onClick={() => setActiveTab('declarations')}
              className={`flex-1 py-2 text-center rounded-md transition ${
                activeTab === 'declarations'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Statutory Declarations ({inspection.declarations.length})
            </button>
            <button
              onClick={() => setActiveTab('readability')}
              className={`flex-1 py-2 text-center rounded-md transition ${
                activeTab === 'readability'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Font Height &amp; Readability
            </button>
          </div>

          {/* Tab 1: Overview, Compliance Score & Violations */}
          {activeTab === 'overview' && (
            <div className="space-y-4 animate-in fade-in duration-150">
              <ComplianceScoreCard
                score={inspection.overallScore}
                status={inspection.status}
                breakdown={inspection.scoreBreakdown}
                ruleVersion={inspection.ruleEngineVersion}
              />

              <ViolationCenter
                violations={inspection.violations}
                onHighlightEvidence={handleHighlightEvidence}
                onOpenReviewModal={handleOpenReviewForViolation}
              />
            </div>
          )}

          {/* Tab 2: Extracted Declarations Table */}
          {activeTab === 'declarations' && (
            <div className="animate-in fade-in duration-150">
              <DeclarationsTable
                declarations={inspection.declarations}
                selectedItemId={selectedItemId}
                onSelectItem={setSelectedItemId}
                onEditDeclaration={() => handleOpenReviewForViolation()}
              />
            </div>
          )}

          {/* Tab 3: Readability & Font Analysis */}
          {activeTab === 'readability' && (
            <div className="animate-in fade-in duration-150">
              <ReadabilityModule declarations={inspection.declarations} />
            </div>
          )}

        </div>

      </div>

      {/* Manual Inspector Review Modal */}
      {showReviewModal && (
        <ManualReviewModal
          inspection={inspection}
          targetViolation={targetViolationForReview}
          onClose={() => {
            setShowReviewModal(false);
            setTargetViolationForReview(null);
          }}
          onSubmitReview={onSaveReview}
        />
      )}

      {/* Official Inspection Report Modal */}
      {showReportModal && (
        <InspectionReportModal
          inspection={inspection}
          onClose={() => setShowReportModal(false)}
        />
      )}
    </div>
  );
};

