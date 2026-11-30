import React, { useState } from 'react';
import { 
  Layers, 
  CheckCircle2, 
  AlertCircle, 
  AlertTriangle, 
  Sliders, 
  FileText, 
  Search, 
  ShieldCheck, 
  Send, 
  HelpCircle,
  Crosshair,
  AlertOctagon,
  Clock,
  Info
} from 'lucide-react';
import { InspectionRecord, InspectorReview, Violation } from '../../types';
import { PageHeader } from '../common/PageHeader';
import { ActiveInspectionBar } from '../common/ActiveInspectionBar';
import { ImageEvidenceViewer } from './ImageEvidenceViewer';

interface EvidenceReviewViewProps {
  inspection: InspectionRecord;
  onNavigate: (view: string) => void;
  onSaveReview: (review: InspectorReview) => void;
  onOpenReportModal: () => void;
  allInspections: InspectionRecord[];
  onSelectInspection: (inspection: InspectionRecord) => void;
}

export const EvidenceReviewView: React.FC<EvidenceReviewViewProps> = ({
  inspection,
  onNavigate,
  onSaveReview,
  onOpenReportModal,
  allInspections,
  onSelectInspection
}) => {
  const [selectedItemId, setSelectedItemId] = useState<string | null>(
    inspection.violations.length > 0 ? (inspection.violations[0].boundingBoxId || inspection.violations[0].id) : null
  );

  const [activeFindingId, setActiveFindingId] = useState<string>(
    inspection.violations.length > 0 ? inspection.violations[0].id : ''
  );

  const [inspectorNotes, setInspectorNotes] = useState<Record<string, string>>({});
  const [findingDecisions, setFindingDecisions] = useState<Record<string, 'CONFIRMED' | 'DISMISSED' | 'LAB_TEST'>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [actionFeedback, setActionFeedback] = useState<string | null>(null);

  const activeFinding = inspection.violations.find((v) => v.id === activeFindingId) || inspection.violations[0];

  const handleSelectFinding = (finding: Violation) => {
    setActiveFindingId(finding.id);
    if (finding.boundingBoxId) {
      setSelectedItemId(finding.boundingBoxId);
    } else {
      setSelectedItemId(null);
    }
  };

  const recordFindingDecision = (findingId: string, decision: 'CONFIRMED' | 'DISMISSED' | 'LAB_TEST') => {
    setFindingDecisions((prev) => ({ ...prev, [findingId]: decision }));
    setActionFeedback(
      decision === 'CONFIRMED'
        ? 'Violation confirmed by officer under Section 36.'
        : decision === 'DISMISSED'
        ? 'Issue dismissed based on inspector physical verification.'
        : 'Sample referred for physical laboratory micrometer testing.'
    );
    setTimeout(() => setActionFeedback(null), 3000);
  };

  const handleFinalSubmit = () => {
    setIsSubmitting(true);
    const hasViolationsConfirmed = Object.values(findingDecisions).includes('CONFIRMED') || inspection.violations.length > 0;
    
    const review: InspectorReview = {
      reviewedBy: inspection.inspectorId,
      inspectorName: inspection.inspectorName,
      reviewedAt: new Date().toISOString(),
      finalStatus: hasViolationsConfirmed ? 'NOTICE_TO_BE_ISSUED' : 'COMPLIANT_CLEARED',
      remarks: Object.values(inspectorNotes).filter(Boolean).join(' | ') || 
        (hasViolationsConfirmed
          ? 'Notice issued under Section 36(1) of Legal Metrology Act, 2009 for packaged commodity non-compliance.'
          : 'All statutory declarations physically cleared on packaging.'),
      digitalSignStamp: `DIGI-SEAL-LM-${Math.floor(100000 + Math.random() * 900000)}`
    };

    setTimeout(() => {
      onSaveReview(review);
      setIsSubmitting(false);
      setActionFeedback('Inspection review officially signed and sealed.');
    }, 400);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Page Header */}
      <PageHeader
        category="Interactive Evidence Examination"
        title="Split-Screen Evidence Review"
        subtitle="Examine original packaging photography, verify detected label bounding regions, and adjudicate statutory compliance findings."
        actions={
          <button
            onClick={onOpenReportModal}
            className="flex items-center space-x-1.5 bg-slate-900 hover:bg-slate-800 text-white font-bold px-4 py-2 rounded-lg text-xs shadow-sm transition"
          >
            <FileText className="h-4 w-4 text-blue-400" />
            <span>Generate Official Certificate</span>
          </button>
        }
        breadcrumbs={[
          { label: 'Inspections', onClick: () => onNavigate('history') },
          { label: inspection.id },
          { label: 'Evidence Review' }
        ]}
      />

      {/* Active Commodity Context Bar */}
      <ActiveInspectionBar
        inspection={inspection}
        activeView="evidence-review"
        onNavigate={onNavigate}
        onOpenReportModal={onOpenReportModal}
        allInspections={allInspections}
        onSelectInspection={onSelectInspection}
      />

      {/* Action Notification Toast */}
      {actionFeedback && (
        <div className="p-3 bg-blue-50 border border-blue-300 text-blue-900 rounded-lg text-xs font-bold flex items-center space-x-2 animate-in fade-in">
          <CheckCircle2 className="h-4 w-4 text-blue-600" />
          <span>{actionFeedback}</span>
        </div>
      )}

      {/* Split-Screen Hero Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Side (6 Cols): Original Uploaded Product Image with Overlay */}
        <div className="lg:col-span-6 space-y-3 sticky top-20">
          <ImageEvidenceViewer
            imageUrl={inspection.imageUrl}
            declarations={inspection.declarations}
            violations={inspection.violations}
            selectedItemId={selectedItemId}
            onSelectItem={setSelectedItemId}
          />

          <div className="bg-slate-50 border border-slate-200 rounded-lg p-2.5 flex items-center justify-between text-[11px] text-slate-500">
            <span>Click any box on the image to inspect coordinates and text.</span>
            <span className="font-mono text-slate-700">DPI: 300 • Calibration: Std</span>
          </div>
        </div>

        {/* Right Side (6 Cols): Finding Inspector & Human-in-the-Loop Adjudication */}
        <div className="lg:col-span-6 space-y-4">
          
          {/* Finding Selector Strip */}
          {inspection.violations.length > 0 ? (
            <div className="bg-white rounded-xl shadow-xs border border-slate-200 p-4 space-y-3">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                Select Finding to Examine on Package ({inspection.violations.length} Available):
              </span>

              <div className="grid grid-cols-1 gap-2">
                {inspection.violations.map((v) => {
                  const isSelected = activeFinding?.id === v.id;
                  const decision = findingDecisions[v.id];

                  return (
                    <div
                      key={v.id}
                      onClick={() => handleSelectFinding(v)}
                      className={`p-3 rounded-lg border cursor-pointer transition flex items-start justify-between ${
                        isSelected
                          ? 'border-blue-500 bg-blue-50/50 ring-1 ring-blue-500/20'
                          : 'border-slate-200 hover:border-slate-300 bg-white'
                      }`}
                    >
                      <div className="space-y-1">
                        <div className="flex items-center space-x-2">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${
                            v.severity === 'HIGH' ? 'bg-rose-50 text-rose-800 border-rose-300' : 'bg-amber-50 text-amber-800 border-amber-300'
                          }`}>
                            {v.severity}
                          </span>
                          <span className="font-mono text-[11px] text-slate-600 font-bold">{v.statutoryClause}</span>
                          {decision && (
                            <span className="text-[10px] font-bold text-blue-700 bg-blue-100 px-1.5 py-0.2 rounded font-mono">
                              {decision}
                            </span>
                          )}
                        </div>
                        <h4 className="text-xs font-bold text-slate-900">{v.title}</h4>
                      </div>

                      <span className="text-xs text-blue-600 font-semibold shrink-0">
                        {isSelected ? 'Selected' : 'Inspect'}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-5 text-center space-y-2">
              <CheckCircle2 className="h-8 w-8 text-emerald-600 mx-auto" />
              <h4 className="text-sm font-bold text-emerald-950">Zero Violations Requiring Adjudication</h4>
              <p className="text-xs text-emerald-800">
                All mandatory label entities pass statutory requirements under Legal Metrology Rules, 2011.
              </p>
            </div>
          )}

          {/* Active Finding Detail Card */}
          {activeFinding && (
            <div className="bg-white rounded-xl shadow-xs border border-slate-200 p-5 space-y-4">
              <div className="border-b border-slate-100 pb-3 flex items-start justify-between">
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="text-xs font-mono font-bold text-rose-700">{activeFinding.statutoryClause}</span>
                    <span className="text-slate-300">•</span>
                    <span className="text-xs text-slate-500 font-semibold">{activeFinding.category}</span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900 mt-0.5">{activeFinding.title}</h3>
                </div>
                <span className="font-mono text-xs font-bold text-slate-700 bg-slate-100 px-2.5 py-1 rounded">
                  {activeFinding.confidence.toFixed(1)}% AI Conf.
                </span>
              </div>

              {/* Finding Explanation */}
              <div className="bg-slate-50 p-3 rounded-lg border border-slate-200 text-xs space-y-1">
                <span className="font-bold text-slate-800 uppercase text-[10px] text-slate-500">
                  Regulatory Clause Analysis:
                </span>
                <p className="text-slate-700 leading-relaxed text-xs">
                  {activeFinding.explanation}
                </p>
              </div>

              {/* Evidence Bounding Status */}
              <div className="text-xs space-y-1">
                <span className="font-bold text-slate-800 uppercase text-[10px] text-slate-500">
                  Detected Evidence on Packaging:
                </span>
                {activeFinding.boundingBoxId ? (
                  <div className="p-3 bg-blue-50/60 border border-blue-200 rounded-lg space-y-1">
                    <div className="flex items-center space-x-1.5 text-blue-900 font-bold">
                      <Crosshair className="h-3.5 w-3.5 text-blue-600" />
                      <span>Bounding Box Annotated on Left Canvas</span>
                    </div>
                    <p className="font-mono text-slate-700 text-[11px]">{activeFinding.detectedEvidence}</p>
                  </div>
                ) : (
                  <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg space-y-1 text-amber-900">
                    <div className="flex items-center space-x-1.5 font-bold">
                      <AlertTriangle className="h-3.5 w-3.5 text-amber-600" />
                      <span>Evidence Coordinates Unavailable</span>
                    </div>
                    <p className="text-[11px] text-amber-800">
                      Declaration was not identified across all detected label regions. Physical verification of secondary panels recommended.
                    </p>
                  </div>
                )}
              </div>

              {/* Inspector Remarks for this Finding */}
              <div className="space-y-1 text-xs">
                <label className="font-bold text-slate-700 block">
                  Officer Inspection Remarks for {activeFinding.statutoryClause}:
                </label>
                <textarea
                  rows={2}
                  value={inspectorNotes[activeFinding.id] || ''}
                  onChange={(e) =>
                    setInspectorNotes((prev) => ({ ...prev, [activeFinding.id]: e.target.value }))
                  }
                  placeholder="Record observations, micrometer measurements, or packaging conditions..."
                  className="w-full p-2.5 border border-slate-300 rounded-md text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>

              {/* Decision Actions */}
              <div className="space-y-2 pt-2 border-t border-slate-100">
                <span className="text-[10px] font-bold uppercase text-slate-500 block">
                  Inspector Adjudication Action:
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <button
                    onClick={() => recordFindingDecision(activeFinding.id, 'CONFIRMED')}
                    className={`p-2 rounded-lg border text-xs font-bold transition flex items-center justify-center space-x-1 ${
                      findingDecisions[activeFinding.id] === 'CONFIRMED'
                        ? 'bg-rose-600 text-white border-rose-700 shadow-sm'
                        : 'bg-rose-50 text-rose-800 border-rose-200 hover:bg-rose-100'
                    }`}
                  >
                    <AlertOctagon className="h-3.5 w-3.5" />
                    <span>Confirm Violation</span>
                  </button>

                  <button
                    onClick={() => recordFindingDecision(activeFinding.id, 'DISMISSED')}
                    className={`p-2 rounded-lg border text-xs font-bold transition flex items-center justify-center space-x-1 ${
                      findingDecisions[activeFinding.id] === 'DISMISSED'
                        ? 'bg-emerald-600 text-white border-emerald-700 shadow-sm'
                        : 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100'
                    }`}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>Dismiss / Clear</span>
                  </button>

                  <button
                    onClick={() => recordFindingDecision(activeFinding.id, 'LAB_TEST')}
                    className={`p-2 rounded-lg border text-xs font-bold transition flex items-center justify-center space-x-1 ${
                      findingDecisions[activeFinding.id] === 'LAB_TEST'
                        ? 'bg-amber-600 text-white border-amber-700 shadow-sm'
                        : 'bg-amber-50 text-amber-800 border-amber-200 hover:bg-amber-100'
                    }`}
                  >
                    <Clock className="h-3.5 w-3.5" />
                    <span>Lab Test</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Final Inspection Endorsement Card */}
          <div className="bg-slate-900 text-white rounded-xl p-5 border border-slate-800 space-y-3">
            <div>
              <h4 className="text-sm font-bold">Complete Adjudication &amp; Sign Official Record</h4>
              <p className="text-xs text-slate-400 mt-0.5">
                Applying digital officer endorsement seals findings into the permanent Legal Metrology inspection audit register.
              </p>
            </div>

            <button
              onClick={handleFinalSubmit}
              disabled={isSubmitting}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 rounded-lg text-xs shadow transition flex items-center justify-center space-x-2"
            >
              <Send className="h-4 w-4" />
              <span>{isSubmitting ? 'Signing Inspection...' : 'Record Final Inspector Determination'}</span>
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};

