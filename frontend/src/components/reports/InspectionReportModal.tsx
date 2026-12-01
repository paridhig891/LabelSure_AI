import React from 'react';
import { 
  X, 
  Printer, 
  Download, 
  ShieldCheck, 
  CheckCircle2, 
  AlertCircle, 
  Clock, 
  Scale, 
  FileCheck2,
  QrCode
} from 'lucide-react';
import { InspectionRecord } from '../../types';
import { inspectionService } from '../../services/inspectionService';

interface InspectionReportModalProps {
  inspection: InspectionRecord;
  onClose: () => void;
  onOpenReview?: () => void;
}

export const InspectionReportModal: React.FC<InspectionReportModalProps> = ({
  inspection,
  onClose,
  onOpenReview
}) => {
  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPdf = async () => {
    await inspectionService.downloadCertificatePdf(inspection.id);
  };

  const formattedDate = new Date(inspection.inspectionDate).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });

  return (
    <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center z-50 p-4 overflow-y-auto">
      <div className="bg-white rounded-xl shadow-2xl max-w-4xl w-full my-8 border border-slate-300 overflow-hidden flex flex-col">
        
        {/* Action Header (No-Print) */}
        <div className="no-print bg-slate-900 text-white px-6 py-3 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center space-x-2">
            <FileCheck2 className="h-4 w-4 text-blue-400" />
            <span className="text-xs font-bold tracking-wide">
              Official Legal Metrology Inspection Certificate Preview
            </span>
          </div>

          <div className="flex items-center space-x-2">
            {onOpenReview && (
              <button
                onClick={onOpenReview}
                className="flex items-center space-x-1.5 bg-amber-600 hover:bg-amber-700 text-white px-3 py-1.5 rounded-md text-xs font-semibold shadow-sm transition cursor-pointer"
              >
                <ShieldCheck className="h-3.5 w-3.5" />
                <span>Officer Determination</span>
              </button>
            )}
            <button
              onClick={handleDownloadPdf}
              className="flex items-center space-x-1.5 bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-1.5 rounded-md text-xs font-semibold shadow-sm transition cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download PDF</span>
            </button>
            <button
              onClick={handlePrint}
              className="flex items-center space-x-1.5 bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded-md text-xs font-semibold shadow-sm transition cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Print</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-white rounded-md hover:bg-slate-800 transition"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Printable Report Document (Official Certificate Layout) */}
        <div id="printable-inspection-report" className="p-8 text-slate-900 font-sans space-y-6 bg-white">
          
          {/* Certificate Header Strip */}
          <div className="border-b-2 border-slate-900 pb-4 flex items-center justify-between">
            <div className="space-y-1">
              <div className="flex items-center space-x-2">
                <div className="h-9 w-9 bg-slate-900 text-white rounded flex items-center justify-center font-bold">
                  <Scale className="h-5 w-5 text-amber-400" />
                </div>
                <div>
                  <h1 className="text-lg font-extrabold tracking-tight uppercase text-slate-950">
                    Government of India • Directorate of Legal Metrology
                  </h1>
                  <p className="text-xs font-semibold text-slate-600">
                    Package Screening Certificate under Legal Metrology (Packaged Commodities) Rules, 2011
                  </p>
                </div>
              </div>
            </div>

            <div className="text-right">
              <span className="text-[10px] font-mono uppercase bg-slate-100 text-slate-700 px-2 py-1 rounded border border-slate-300 font-bold block">
                FORM LM-PC-SCREEN-04
              </span>
              <p className="text-xs font-mono font-bold text-slate-900 mt-1">
                Ref: {inspection.id}
              </p>
            </div>
          </div>

          {/* Inspection Metadata Table */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-50 border border-slate-200 p-4 rounded-lg text-xs">
            <div>
              <span className="text-[10px] font-bold uppercase text-slate-500 block">Inspection Date</span>
              <span className="font-semibold text-slate-800">{formattedDate}</span>
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase text-slate-500 block">Inspecting Officer</span>
              <span className="font-semibold text-slate-800">{inspection.inspectorName}</span>
              <span className="text-[10px] font-mono text-slate-500 block">({inspection.inspectorId})</span>
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase text-slate-500 block">Rule Engine Version</span>
              <span className="font-mono font-bold text-slate-800">PCR v{inspection.ruleEngineVersion}</span>
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase text-slate-500 block">Screening Determination</span>
              <span className={`inline-block px-2 py-0.5 rounded text-[11px] font-bold border mt-0.5 ${
                inspection.status === 'COMPLIANT'
                  ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                  : inspection.status === 'POTENTIAL_VIOLATIONS'
                  ? 'bg-rose-100 text-rose-800 border-rose-300'
                  : 'bg-amber-100 text-amber-800 border-amber-300'
              }`}>
                {inspection.status === 'COMPLIANT' ? 'PASS / COMPLIANT' : 
                 inspection.status === 'POTENTIAL_VIOLATIONS' ? 'POTENTIAL VIOLATIONS' : 'REQUIRES REVIEW'}
              </span>
            </div>
          </div>

          {/* Commodity Details */}
          <div className="border border-slate-200 rounded-lg p-4 space-y-2 text-xs">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 border-b border-slate-100 pb-1">
              Sample Commodity Under Inspection
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div>
                <span className="text-slate-500 block text-[11px]">Product Name:</span>
                <span className="font-bold text-slate-900">{inspection.product.name}</span>
              </div>
              <div>
                <span className="text-slate-500 block text-[11px]">Manufacturer / Brand:</span>
                <span className="font-semibold text-slate-800">{inspection.product.brand}</span>
              </div>
              <div>
                <span className="text-slate-500 block text-[11px]">Batch Number:</span>
                <span className="font-mono font-semibold text-slate-800">{inspection.product.batchNumber || 'N/A'}</span>
              </div>
              <div>
                <span className="text-slate-500 block text-[11px]">Sampling Location:</span>
                <span className="font-semibold text-slate-800">{inspection.product.sampleLocation}</span>
              </div>
            </div>
          </div>

          {/* Middle: Evidence Image & Compliance Scores */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            
            {/* Scanned Image with Bounding Boxes */}
            <div className="md:col-span-5 border border-slate-200 rounded-lg p-2 bg-slate-50 flex flex-col items-center justify-center">
              <span className="text-[10px] font-bold text-slate-500 mb-1 uppercase">Sample Photographic Evidence</span>
              <img
                src={inspection.imageUrl}
                alt="Packaged Evidence"
                className="max-h-56 object-contain rounded border border-slate-300"
              />
              <span className="text-[9px] text-slate-400 mt-1 font-mono">
                Screening OCR Scan ID: {inspection.id}
              </span>
            </div>

            {/* Score & Sub-scores */}
            <div className="md:col-span-7 border border-slate-200 rounded-lg p-4 space-y-3 text-xs flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                  <span className="font-bold uppercase text-slate-600 text-[11px]">Overall Compliance Index</span>
                  <span className="text-2xl font-extrabold font-mono text-slate-900">
                    {inspection.overallScore} / 100
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 mt-3 text-[11px]">
                  <div className="bg-slate-50 p-2 rounded border border-slate-200">
                    <span className="text-slate-500 block">Mandatory Declarations:</span>
                    <span className="font-bold font-mono text-slate-900">{inspection.scoreBreakdown.mandatoryDeclarations}%</span>
                  </div>
                  <div className="bg-slate-50 p-2 rounded border border-slate-200">
                    <span className="text-slate-500 block">Formatting &amp; Tax Line:</span>
                    <span className="font-bold font-mono text-slate-900">{inspection.scoreBreakdown.formattingAndTax}%</span>
                  </div>
                  <div className="bg-slate-50 p-2 rounded border border-slate-200">
                    <span className="text-slate-500 block">Numeral / Font Height:</span>
                    <span className="font-bold font-mono text-slate-900">{inspection.scoreBreakdown.readabilityAndFont}%</span>
                  </div>
                  <div className="bg-slate-50 p-2 rounded border border-slate-200">
                    <span className="text-slate-500 block">PDP Placement:</span>
                    <span className="font-bold font-mono text-slate-900">{inspection.scoreBreakdown.placementAndVisibility}%</span>
                  </div>
                </div>
              </div>

              {/* Notice statement */}
              <p className="text-[10px] text-slate-500 italic bg-amber-50/50 p-2 rounded border border-amber-200">
                Notice: All declarations were tested against the Second Schedule and Rule 6(1) provisions of the Legal Metrology (Packaged Commodities) Rules, 2011.
              </p>
            </div>

          </div>

          {/* Statutory Findings / Violations */}
          {inspection.violations.length > 0 && (
            <div className="border border-rose-200 bg-rose-50/30 rounded-lg p-4 space-y-2 text-xs">
              <h3 className="font-bold text-rose-900 uppercase text-[11px] flex items-center space-x-1.5">
                <AlertCircle className="h-4 w-4 text-rose-600" />
                <span>Statutory Irregularities &amp; Deficiencies Detected</span>
              </h3>
              <div className="space-y-2">
                {inspection.violations.map((v, i) => (
                  <div key={v.id} className="bg-white p-2.5 rounded border border-rose-200 text-xs">
                    <div className="flex items-center justify-between font-bold text-slate-900">
                      <span>{i + 1}. {v.title}</span>
                      <span className="font-mono text-[10px] text-rose-700 bg-rose-100 px-1.5 py-0.5 rounded">
                        {v.statutoryClause}
                      </span>
                    </div>
                    <p className="text-slate-600 text-[11px] mt-0.5">{v.explanation}</p>
                    <p className="text-slate-800 font-semibold text-[11px] mt-1">
                      Action Required: {v.recommendedAction}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Extracted Declarations Summary Table */}
          <div className="border border-slate-200 rounded-lg overflow-hidden text-xs">
            <div className="bg-slate-100 px-4 py-2 font-bold uppercase text-[10px] text-slate-700">
              Statutory Declarations Verification Log
            </div>
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-semibold text-[10px]">
                <tr>
                  <th className="py-2 px-3">Declaration</th>
                  <th className="py-2 px-3">Rule</th>
                  <th className="py-2 px-3">Detected Value</th>
                  <th className="py-2 px-3">Confidence</th>
                  <th className="py-2 px-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {inspection.declarations.map((d) => (
                  <tr key={d.id}>
                    <td className="py-1.5 px-3 font-semibold text-slate-900">{d.field}</td>
                    <td className="py-1.5 px-3 font-mono text-[10px] text-slate-500">{d.statutoryRule}</td>
                    <td className="py-1.5 px-3 font-mono text-[10px] text-slate-700">{d.detectedValue}</td>
                    <td className="py-1.5 px-3 font-mono text-[10px] text-slate-600">{d.confidence.toFixed(1)}%</td>
                    <td className="py-1.5 px-3 font-bold text-[10px]">
                      <span className={d.status === 'PASS' ? 'text-emerald-700' : 'text-rose-700'}>
                        {d.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Inspector Remarks & Digital Verification Seal */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t-2 border-slate-900 pt-4 text-xs">
            <div className="space-y-1">
              <span className="text-[10px] font-bold uppercase text-slate-500 block">
                Official Inspecting Officer Endorsement
              </span>
              <p className="text-slate-800 italic text-[11px] bg-slate-50 p-2.5 rounded border border-slate-200">
                &quot;{inspection.inspectorReview?.remarks || 'Physical package screened through LabelSure AI compliance engine. Observations recorded for enforcement review.'}&quot;
              </p>
            </div>

            <div className="flex items-center justify-end space-x-3 text-right">
              <div className="space-y-0.5">
                <span className="text-[10px] font-bold text-slate-400 uppercase block">Digital Audit Seal</span>
                <p className="font-mono text-xs font-bold text-slate-900">
                  {inspection.inspectorReview?.digitalSignStamp || 'CERT-LM-MP-2026-VERIFIED'}
                </p>
                <p className="text-[10px] text-slate-500">
                  Legal Metrology Officer (Central Directorate)
                </p>
              </div>
              <div className="h-16 w-16 border-2 border-dashed border-slate-300 rounded p-1 flex items-center justify-center bg-slate-50">
                <QrCode className="h-12 w-12 text-slate-800" />
              </div>
            </div>
          </div>

          {/* Bottom Statutory Notice */}
          <div className="text-center text-[10px] text-slate-400 border-t border-slate-200 pt-3">
            National Legal Metrology Digital Surveillance Network • Directorate of Legal Metrology, Department of Consumer Affairs • Certified under Legal Metrology Act, 2009
          </div>

        </div>

      </div>
    </div>
  );
};

