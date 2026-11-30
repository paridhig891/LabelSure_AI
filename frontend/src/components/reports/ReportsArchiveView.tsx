import React, { useState } from 'react';
import { FileText, Printer, Search, Download, CheckCircle2, AlertCircle, Eye } from 'lucide-react';
import { InspectionRecord } from '../../types';
import { InspectionReportModal } from './InspectionReportModal';
import { PageHeader } from '../common/PageHeader';

interface ReportsArchiveViewProps {
  inspections: InspectionRecord[];
}

export const ReportsArchiveView: React.FC<ReportsArchiveViewProps> = ({ inspections }) => {
  const [selectedReportInspection, setSelectedReportInspection] = useState<InspectionRecord | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const filtered = inspections.filter(
    (i) =>
      i.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      i.product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      i.inspectorName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Page Header */}
      <PageHeader
        category="Statutory Records &amp; Certifications"
        title="Form LM-PC-SCREEN-04 Inspection Certificates"
        subtitle="Archived statutory compliance screening certificates with photographic evidence logs, rule deficiency audits, and digital officer endorsement stamps."
      />

      {/* Search Input */}
      <div className="bg-white rounded-xl shadow-xs border border-slate-200 p-4">
        <div className="relative">
          <Search className="h-4 w-4 absolute left-3 top-2.5 text-slate-400" />
          <input
            type="text"
            placeholder="Search report certificates by Inspection ID, Product, or Officer..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-3 py-2 border border-slate-200 rounded-lg text-xs placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Grid of Report Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((record) => (
          <div
            key={record.id}
            className="bg-white rounded-xl shadow-xs border border-slate-200 p-5 space-y-4 hover:shadow-md transition flex flex-col justify-between"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-slate-900">{record.id}</span>
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${
                  record.status === 'COMPLIANT'
                    ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                    : record.status === 'POTENTIAL_VIOLATIONS'
                    ? 'bg-rose-50 text-rose-800 border-rose-300'
                    : 'bg-amber-50 text-amber-800 border-amber-300'
                }`}>
                  {record.status === 'COMPLIANT' ? 'PASS' : 
                   record.status === 'POTENTIAL_VIOLATIONS' ? 'VIOLATIONS' : 'REVIEW'}
                </span>
              </div>

              <h3 className="font-bold text-sm text-slate-900 line-clamp-1">{record.product.name}</h3>
              <p className="text-xs text-slate-500 line-clamp-1">{record.product.brand}</p>
              
              <div className="pt-2 border-t border-slate-100 text-xs text-slate-600 space-y-1">
                <div className="flex justify-between">
                  <span className="text-slate-400">Inspected on:</span>
                  <span className="font-mono">{new Date(record.inspectionDate).toLocaleDateString('en-IN')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Compliance Index:</span>
                  <span className="font-mono font-bold text-slate-900">{record.overallScore}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Digital Seal:</span>
                  <span className="font-mono text-[10px] text-blue-600 font-semibold truncate max-w-[140px]">
                    {record.inspectorReview?.digitalSignStamp || 'VERIFIED-SEAL'}
                  </span>
                </div>
              </div>
            </div>

            <button
              onClick={() => setSelectedReportInspection(record)}
              className="w-full flex items-center justify-center space-x-1.5 bg-slate-900 hover:bg-slate-800 text-white font-semibold py-2 px-3 rounded-lg text-xs transition cursor-pointer"
            >
              <FileText className="h-3.5 w-3.5 text-blue-400" />
              <span>View &amp; Print Official Certificate</span>
            </button>
          </div>
        ))}
      </div>

      {/* Report Modal */}
      {selectedReportInspection && (
        <InspectionReportModal
          inspection={selectedReportInspection}
          onClose={() => setSelectedReportInspection(null)}
        />
      )}
    </div>
  );
};
