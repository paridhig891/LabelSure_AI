import React, { useState } from 'react';
import { 
  X, 
  ShieldCheck, 
  CheckCircle2, 
  AlertOctagon, 
  Clock, 
  FileCheck2, 
  Send,
  AlertTriangle
} from 'lucide-react';
import { InspectionRecord, InspectorReview, Violation } from '../../types';

interface ManualReviewModalProps {
  inspection: InspectionRecord;
  targetViolation?: Violation | null;
  onClose: () => void;
  onSubmitReview: (review: InspectorReview) => void;
}

export const ManualReviewModal: React.FC<ManualReviewModalProps> = ({
  inspection,
  targetViolation,
  onClose,
  onSubmitReview
}) => {
  const [finalStatus, setFinalStatus] = useState<InspectorReview['finalStatus']>(
    inspection.status === 'COMPLIANT' ? 'COMPLIANT_CLEARED' : 'NOTICE_TO_BE_ISSUED'
  );
  const [remarks, setRemarks] = useState<string>(
    targetViolation
      ? `Investigated flagged issue regarding ${targetViolation.title}. ${targetViolation.recommendedAction}`
      : inspection.status === 'COMPLIANT'
      ? 'Product verified in accordance with Legal Metrology (Packaged Commodities) Rules, 2011. Cleared for retail distribution.'
      : 'Statutory non-compliance identified. Show Cause Notice recommended under Section 36(1) of Legal Metrology Act, 2009.'
  );
  const [noticeSection, setNoticeSection] = useState<string>('Section 36(1), Legal Metrology Act, 2009');
  const [inspectorName, setInspectorName] = useState<string>('Inspector Rajesh Sharma');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const review: InspectorReview = {
      reviewedBy: 'LMO-MP-412',
      inspectorName,
      reviewedAt: new Date().toISOString(),
      finalStatus,
      remarks,
      noticeSection: finalStatus === 'NOTICE_TO_BE_ISSUED' ? noticeSection : undefined,
      digitalSignStamp: `DIGI-SEAL-LM-${Math.floor(100000 + Math.random() * 900000)}`
    };
    onSubmitReview(review);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full overflow-hidden border border-slate-200 animate-in fade-in zoom-in-95 duration-150">
        
        {/* Header */}
        <div className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <FileCheck2 className="h-5 w-5 text-blue-400" />
            <div>
              <h3 className="text-sm font-bold">Authorized Inspector Review &amp; Determination</h3>
              <p className="text-[11px] text-slate-400">
                Inspection Ref: <span className="font-mono text-white">{inspection.id}</span> • Rule Engine Assistant
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1 rounded-md hover:bg-slate-800 transition"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5 text-xs">
          
          {/* Target Issue Highlight if opened for specific violation */}
          {targetViolation && (
            <div className="bg-rose-50 border border-rose-200 rounded-lg p-3 space-y-1">
              <div className="flex items-center justify-between text-rose-800 font-bold">
                <span>Flagged Issue: {targetViolation.title}</span>
                <span className="font-mono text-[10px]">{targetViolation.statutoryClause}</span>
              </div>
              <p className="text-rose-700 text-[11px]">{targetViolation.explanation}</p>
            </div>
          )}

          {/* Determination Selection */}
          <div className="space-y-2">
            <label className="font-bold text-slate-800 block text-xs">
              Inspector Final Determination (Human-in-the-Loop Override):
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              
              <div
                onClick={() => setFinalStatus('COMPLIANT_CLEARED')}
                className={`p-3 rounded-lg border cursor-pointer transition text-center space-y-1 ${
                  finalStatus === 'COMPLIANT_CLEARED'
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-900 ring-2 ring-emerald-500/20'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <CheckCircle2 className="h-5 w-5 mx-auto text-emerald-600" />
                <p className="font-bold text-xs">Mark Compliant</p>
                <p className="text-[10px] text-slate-500">Dismiss AI flag / valid on package</p>
              </div>

              <div
                onClick={() => setFinalStatus('NOTICE_TO_BE_ISSUED')}
                className={`p-3 rounded-lg border cursor-pointer transition text-center space-y-1 ${
                  finalStatus === 'NOTICE_TO_BE_ISSUED'
                    ? 'border-rose-500 bg-rose-50 text-rose-900 ring-2 ring-rose-500/20'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <AlertOctagon className="h-5 w-5 mx-auto text-rose-600" />
                <p className="font-bold text-xs">Confirm Violation</p>
                <p className="text-[10px] text-slate-500">Issue Show Cause / Compound</p>
              </div>

              <div
                onClick={() => setFinalStatus('FURTHER_PHYSICAL_INSPECTION')}
                className={`p-3 rounded-lg border cursor-pointer transition text-center space-y-1 ${
                  finalStatus === 'FURTHER_PHYSICAL_INSPECTION'
                    ? 'border-amber-500 bg-amber-50 text-amber-900 ring-2 ring-amber-500/20'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <Clock className="h-5 w-5 mx-auto text-amber-600" />
                <p className="font-bold text-xs">Physical Verification</p>
                <p className="text-[10px] text-slate-500">Lab test or micrometer check</p>
              </div>

            </div>
          </div>

          {/* Statutory Notice Section if issuing notice */}
          {finalStatus === 'NOTICE_TO_BE_ISSUED' && (
            <div>
              <label className="font-bold text-slate-700 block text-xs">
                Statutory Notice Section Citation:
              </label>
              <input
                type="text"
                value={noticeSection}
                onChange={(e) => setNoticeSection(e.target.value)}
                className="w-full mt-1 px-3 py-2 border border-slate-300 rounded-md text-xs font-medium focus:ring-1 focus:ring-blue-500"
              />
            </div>
          )}

          {/* Inspector Remarks */}
          <div>
            <label className="font-bold text-slate-700 block text-xs">
              Official Inspector Observations &amp; Remarks:
            </label>
            <textarea
              rows={3}
              value={remarks}
              onChange={(e) => setRemarks(e.target.value)}
              placeholder="Record physical examination findings, batch notes, or explanation for overriding AI determination..."
              className="w-full mt-1 p-2.5 border border-slate-300 rounded-md text-xs text-slate-800 focus:ring-1 focus:ring-blue-500"
              required
            />
          </div>

          {/* Digital Signature Credentials */}
          <div className="grid grid-cols-2 gap-3 bg-slate-50 p-3 rounded-lg border border-slate-200 text-xs">
            <div>
              <label className="text-[10px] font-semibold text-slate-500">Authorized Officer Name</label>
              <input
                type="text"
                value={inspectorName}
                onChange={(e) => setInspectorName(e.target.value)}
                className="w-full mt-0.5 px-2 py-1 bg-white border border-slate-300 rounded text-xs font-semibold"
              />
            </div>
            <div>
              <label className="text-[10px] font-semibold text-slate-500">Officer Designation</label>
              <p className="mt-1 font-mono font-bold text-slate-800 text-[11px]">
                LMO Grade-I (Govt. of MP)
              </p>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex items-center justify-end space-x-3 pt-3 border-t border-slate-200">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-slate-700 hover:text-slate-900 border border-slate-300 rounded-md hover:bg-slate-50 font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex items-center space-x-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md font-bold shadow-sm"
            >
              <Send className="h-3.5 w-3.5" />
              <span>Record &amp; Sign Inspection</span>
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};

