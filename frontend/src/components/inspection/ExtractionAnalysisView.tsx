import React, { useState } from 'react';
import { 
  FileSearch, 
  CheckCircle2, 
  AlertCircle, 
  AlertTriangle, 
  Edit3, 
  Save, 
  X, 
  ArrowRight, 
  Scale, 
  Info, 
  ShieldCheck,
  Search,
  Check
} from 'lucide-react';
import { InspectionRecord, DeclarationItem, DeclarationStatus } from '../../types';
import { PageHeader } from '../common/PageHeader';
import { ActiveInspectionBar } from '../common/ActiveInspectionBar';
import { ReadabilityModule } from './ReadabilityModule';

interface ExtractionAnalysisViewProps {
  inspection: InspectionRecord;
  onNavigate: (view: string) => void;
  onUpdateDeclaration: (updated: DeclarationItem) => void;
  onOpenReportModal: () => void;
  onOpenReviewModal: () => void;
  allInspections: InspectionRecord[];
  onSelectInspection: (inspection: InspectionRecord) => void;
}

export const ExtractionAnalysisView: React.FC<ExtractionAnalysisViewProps> = ({
  inspection,
  onNavigate,
  onUpdateDeclaration,
  onOpenReportModal,
  onOpenReviewModal,
  allInspections,
  onSelectInspection
}) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editValue, setEditValue] = useState<string>('');
  const [editStatus, setEditStatus] = useState<DeclarationStatus>('PASS');
  const [searchTerm, setSearchTerm] = useState('');
  const [showReadability, setShowReadability] = useState(false);

  const startEdit = (item: DeclarationItem) => {
    setEditingId(item.id);
    setEditValue(item.detectedValue);
    setEditStatus(item.status);
  };

  const cancelEdit = () => {
    setEditingId(null);
  };

  const saveEdit = (item: DeclarationItem) => {
    onUpdateDeclaration({
      ...item,
      detectedValue: editValue,
      status: editStatus,
      inspectorOverride: {
        status: editStatus,
        overrideBy: inspection.inspectorId,
        overrideAt: new Date().toISOString(),
        reason: 'Authorized inspector OCR correction in screening terminal'
      }
    });
    setEditingId(null);
  };

  const filteredDeclarations = inspection.declarations.filter(
    (d) =>
      d.field.toLowerCase().includes(searchTerm.toLowerCase()) ||
      d.detectedValue.toLowerCase().includes(searchTerm.toLowerCase()) ||
      d.statutoryRule.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Page Header */}
      <PageHeader
        category="Statutory Entity Extraction"
        title="Extraction &amp; Declaration Analysis"
        subtitle="Review, verify and edit structured Legal Metrology entities extracted from the package label by multimodal OCR perception models."
        actions={
          <button
            onClick={() => onNavigate('compliance-results')}
            className="flex items-center space-x-1.5 bg-blue-600 hover:bg-blue-700 text-white font-bold px-4 py-2 rounded-lg text-xs shadow-sm transition"
          >
            <span>Proceed to Compliance Results</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        }
        breadcrumbs={[
          { label: 'Inspections', onClick: () => onNavigate('history') },
          { label: inspection.id },
          { label: 'Extraction & Analysis' }
        ]}
      />

      {/* Active Commodity Context Bar */}
      <ActiveInspectionBar
        inspection={inspection}
        activeView="extraction"
        onNavigate={onNavigate}
        onOpenReportModal={onOpenReportModal}
        onOpenReviewModal={onOpenReviewModal}
        allInspections={allInspections}
        onSelectInspection={onSelectInspection}
      />

      {/* Notice Banner */}
      <div className="bg-blue-50/70 border border-blue-200 rounded-xl p-4 flex items-start space-x-3 text-xs text-blue-900">
        <Info className="h-4 w-4 text-blue-600 shrink-0 mt-0.5" />
        <div className="space-y-0.5">
          <p className="font-bold">Human-in-the-Loop Extraction Verification</p>
          <p className="text-blue-800 text-[11px] leading-relaxed">
            AI extracts raw text and tags mandatory Legal Metrology Rule 6 declarations. If an OCR transcription is slightly skewed or missing due to package curvature, authorized inspectors can directly click the pencil icon to modify the value before compliance rule evaluation.
          </p>
        </div>
      </div>

      {/* Main Extracted Declarations Card */}
      <div className="bg-white rounded-xl shadow-xs border border-slate-200 p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
          <div>
            <h3 className="text-sm font-bold text-slate-900">
              Statutory Declarations Register ({inspection.declarations.length} Detected)
            </h3>
            <p className="text-xs text-slate-500">
              Tested against Legal Metrology (Packaged Commodities) Rules, 2011 Schedule II &amp; Rule 6
            </p>
          </div>

          {/* Search box */}
          <div className="relative w-full sm:w-64">
            <Search className="h-3.5 w-3.5 absolute left-3 top-2.5 text-slate-400" />
            <input
              type="text"
              placeholder="Search declarations..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-8 pr-3 py-1.5 border border-slate-200 rounded-lg text-xs placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* Declarations Table */}
        <div className="overflow-x-auto border border-slate-200 rounded-lg">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 uppercase text-[10px] font-semibold tracking-wider">
              <tr>
                <th className="py-2.5 px-3">Declaration Name</th>
                <th className="py-2.5 px-3">Statutory Rule</th>
                <th className="py-2.5 px-3">Detected Value (OCR Extract)</th>
                <th className="py-2.5 px-3">Confidence</th>
                <th className="py-2.5 px-3">Est. Font Ht</th>
                <th className="py-2.5 px-3">Extraction Status</th>
                <th className="py-2.5 px-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredDeclarations.map((item) => {
                const isEditing = editingId === item.id;

                return (
                  <tr key={item.id} className="hover:bg-slate-50/80 transition">
                    <td className="py-3 px-3 font-semibold text-slate-900 whitespace-nowrap">
                      {item.field}
                    </td>

                    <td className="py-3 px-3 font-mono text-[11px] text-slate-500 whitespace-nowrap">
                      {item.statutoryRule}
                    </td>

                    <td className="py-3 px-3">
                      {isEditing ? (
                        <input
                          type="text"
                          value={editValue}
                          onChange={(e) => setEditValue(e.target.value)}
                          className="w-full px-2 py-1 border border-blue-400 rounded text-xs font-mono bg-white focus:outline-none focus:ring-1 focus:ring-blue-500"
                        />
                      ) : (
                        <div className="space-y-0.5">
                          <span className="font-mono text-slate-800 text-[11px] font-medium block">
                            {item.detectedValue}
                          </span>
                          {item.inspectorOverride && (
                            <span className="text-[10px] text-blue-600 bg-blue-50 px-1.5 py-0.2 rounded font-semibold inline-block">
                              Edited by Inspector
                            </span>
                          )}
                        </div>
                      )}
                    </td>

                    <td className="py-3 px-3 font-mono text-[11px] whitespace-nowrap">
                      <span className={item.confidence >= 90 ? 'text-emerald-700 font-bold' : 'text-amber-700'}>
                        {item.confidence.toFixed(1)}%
                      </span>
                    </td>

                    <td className="py-3 px-3 font-mono text-[11px] whitespace-nowrap">
                      {item.estimatedFontHeightMm ? (
                        <span className={item.minStatutoryHeightMm && item.estimatedFontHeightMm < item.minStatutoryHeightMm ? 'text-rose-600 font-bold' : 'text-slate-700'}>
                          {item.estimatedFontHeightMm} mm
                        </span>
                      ) : (
                        <span className="text-slate-400">N/A</span>
                      )}
                    </td>

                    <td className="py-3 px-3 whitespace-nowrap">
                      {isEditing ? (
                        <select
                          value={editStatus}
                          onChange={(e) => setEditStatus(e.target.value as DeclarationStatus)}
                          className="px-2 py-1 border border-slate-300 rounded text-xs bg-white"
                        >
                          <option value="PASS">PASS</option>
                          <option value="POTENTIAL_VIOLATION">VIOLATION</option>
                          <option value="REVIEW">REVIEW</option>
                        </select>
                      ) : item.status === 'PASS' ? (
                        <span className="inline-flex items-center space-x-1 text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded text-[10px] font-bold">
                          <CheckCircle2 className="h-3 w-3 text-emerald-600" />
                          <span>PASS</span>
                        </span>
                      ) : item.status === 'POTENTIAL_VIOLATION' ? (
                        <span className="inline-flex items-center space-x-1 text-rose-700 bg-rose-50 border border-rose-200 px-2 py-0.5 rounded text-[10px] font-bold">
                          <AlertCircle className="h-3 w-3 text-rose-600" />
                          <span>VIOLATION</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center space-x-1 text-amber-700 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded text-[10px] font-bold">
                          <AlertTriangle className="h-3 w-3 text-amber-600" />
                          <span>REVIEW</span>
                        </span>
                      )}
                    </td>

                    <td className="py-3 px-3 text-right whitespace-nowrap">
                      {isEditing ? (
                        <div className="flex items-center justify-end space-x-1">
                          <button
                            onClick={() => saveEdit(item)}
                            className="p-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded transition"
                            title="Save Correction"
                          >
                            <Check className="h-3.5 w-3.5" />
                          </button>
                          <button
                            onClick={cancelEdit}
                            className="p-1 bg-slate-200 hover:bg-slate-300 text-slate-700 rounded transition"
                            title="Cancel"
                          >
                            <X className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => startEdit(item)}
                          className="p-1 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded transition"
                          title="Edit extracted value"
                        >
                          <Edit3 className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Readability & Numeral Height Module Toggle */}
      <div className="bg-white rounded-xl shadow-xs border border-slate-200 p-4">
        <div className="flex items-center justify-between cursor-pointer" onClick={() => setShowReadability(!showReadability)}>
          <div className="flex items-center space-x-2">
            <Scale className="h-4 w-4 text-blue-600" />
            <h4 className="text-xs font-bold text-slate-900">
              Readability &amp; Numeral Height Analysis (Second Schedule Table)
            </h4>
          </div>
          <button className="text-xs font-semibold text-blue-600 hover:underline">
            {showReadability ? 'Hide Module' : 'Expand Module'}
          </button>
        </div>

        {showReadability && (
          <div className="mt-4 pt-4 border-t border-slate-100">
            <ReadabilityModule declarations={inspection.declarations} />
          </div>
        )}
      </div>

      {/* Next Step Action Card */}
      <div className="flex items-center justify-between bg-slate-900 text-white rounded-xl p-5 border border-slate-800">
        <div>
          <h4 className="text-sm font-bold">Extraction Verified? Proceed to Rule Evaluation</h4>
          <p className="text-xs text-slate-400 mt-0.5">
            Test these structured fields against Legal Metrology Rules v2026.1 and generate statutory compliance findings.
          </p>
        </div>
        <button
          onClick={() => onNavigate('compliance-results')}
          className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white font-bold px-4 py-2.5 rounded-lg text-xs shadow-sm transition"
        >
          <span>View Compliance Results</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};

