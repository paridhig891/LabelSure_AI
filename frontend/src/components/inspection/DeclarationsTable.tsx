import React, { useState } from 'react';
import { CheckCircle2, AlertTriangle, AlertCircle, Search, Filter, ExternalLink, Edit3 } from 'lucide-react';
import { DeclarationItem, DeclarationStatus } from '../../types';

interface DeclarationsTableProps {
  declarations: DeclarationItem[];
  selectedItemId: string | null;
  onSelectItem: (id: string | null) => void;
  onEditDeclaration?: (declaration: DeclarationItem) => void;
}

export const DeclarationsTable: React.FC<DeclarationsTableProps> = ({
  declarations,
  selectedItemId,
  onSelectItem,
  onEditDeclaration
}) => {
  const [statusFilter, setStatusFilter] = useState<'ALL' | DeclarationStatus>('ALL');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredDeclarations = declarations.filter((item) => {
    const matchesFilter = statusFilter === 'ALL' || item.status === statusFilter;
    const matchesSearch =
      item.field.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.detectedValue.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.statutoryRule.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const getStatusBadge = (status: DeclarationStatus) => {
    switch (status) {
      case 'PASS':
        return (
          <span className="inline-flex items-center space-x-1 bg-emerald-50 text-emerald-700 border border-emerald-300 px-2 py-0.5 rounded text-[11px] font-bold">
            <CheckCircle2 className="h-3 w-3 text-emerald-600" />
            <span>PASS</span>
          </span>
        );
      case 'POTENTIAL_VIOLATION':
        return (
          <span className="inline-flex items-center space-x-1 bg-rose-50 text-rose-700 border border-rose-300 px-2 py-0.5 rounded text-[11px] font-bold">
            <AlertCircle className="h-3 w-3 text-rose-600" />
            <span>POTENTIAL VIOLATION</span>
          </span>
        );
      case 'REVIEW':
        return (
          <span className="inline-flex items-center space-x-1 bg-amber-50 text-amber-700 border border-amber-300 px-2 py-0.5 rounded text-[11px] font-bold">
            <AlertTriangle className="h-3 w-3 text-amber-600" />
            <span>REQUIRES REVIEW</span>
          </span>
        );
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 space-y-4">
      {/* Title & Filter Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
        <div>
          <h3 className="text-sm font-bold text-slate-900">Extracted Statutory Declarations</h3>
          <p className="text-xs text-slate-500">
            Automated OCR entity extraction mapped to Legal Metrology Rule 6 &amp; 7
          </p>
        </div>

        {/* Filter Badges */}
        <div className="flex items-center space-x-2">
          <div className="flex items-center bg-slate-100 p-0.5 rounded-md text-xs border border-slate-200">
            <button
              onClick={() => setStatusFilter('ALL')}
              className={`px-2 py-1 rounded text-[11px] font-semibold transition ${
                statusFilter === 'ALL' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              All ({declarations.length})
            </button>
            <button
              onClick={() => setStatusFilter('PASS')}
              className={`px-2 py-1 rounded text-[11px] font-semibold transition ${
                statusFilter === 'PASS' ? 'bg-emerald-600 text-white shadow-xs' : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              Pass
            </button>
            <button
              onClick={() => setStatusFilter('POTENTIAL_VIOLATION')}
              className={`px-2 py-1 rounded text-[11px] font-semibold transition ${
                statusFilter === 'POTENTIAL_VIOLATION' ? 'bg-rose-600 text-white shadow-xs' : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              Violations
            </button>
            <button
              onClick={() => setStatusFilter('REVIEW')}
              className={`px-2 py-1 rounded text-[11px] font-semibold transition ${
                statusFilter === 'REVIEW' ? 'bg-amber-600 text-white shadow-xs' : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              Review
            </button>
          </div>
        </div>
      </div>

      {/* Search Input */}
      <div className="relative">
        <Search className="h-4 w-4 absolute left-3 top-2.5 text-slate-400" />
        <input
          type="text"
          placeholder="Filter declarations (e.g. MRP, Consumer Care, Manufacturer)..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-9 pr-3 py-1.5 border border-slate-200 rounded-lg text-xs placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-blue-500"
        />
      </div>

      {/* Table Content */}
      <div className="overflow-x-auto border border-slate-200 rounded-lg">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-semibold uppercase text-[10px] tracking-wider">
            <tr>
              <th className="py-2.5 px-3">Statutory Declaration</th>
              <th className="py-2.5 px-3">Rule Clause</th>
              <th className="py-2.5 px-3">Extracted OCR Value</th>
              <th className="py-2.5 px-3">Est. Font</th>
              <th className="py-2.5 px-3">Confidence</th>
              <th className="py-2.5 px-3">Status</th>
              <th className="py-2.5 px-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filteredDeclarations.length === 0 ? (
              <tr>
                <td colSpan={7} className="py-6 text-center text-slate-400">
                  No matching declarations found.
                </td>
              </tr>
            ) : (
              filteredDeclarations.map((item) => {
                const isSelected = selectedItemId === item.id || selectedItemId === item.boundingBox?.id;

                return (
                  <tr
                    key={item.id}
                    onClick={() => onSelectItem(item.id)}
                    className={`cursor-pointer transition hover:bg-blue-50/40 ${
                      isSelected ? 'bg-blue-50/80 font-medium' : ''
                    }`}
                  >
                    <td className="py-2.5 px-3 font-semibold text-slate-900">
                      {item.field}
                    </td>

                    <td className="py-2.5 px-3 font-mono text-[11px] text-slate-500 whitespace-nowrap">
                      {item.statutoryRule}
                    </td>

                    <td className="py-2.5 px-3 max-w-xs truncate text-slate-700">
                      <span title={item.detectedValue} className="font-mono text-[11px]">
                        {item.detectedValue}
                      </span>
                    </td>

                    <td className="py-2.5 px-3 font-mono text-[11px]">
                      {item.estimatedFontHeightMm ? (
                        <span className={item.minStatutoryHeightMm && item.estimatedFontHeightMm < item.minStatutoryHeightMm ? 'text-rose-600 font-bold' : 'text-slate-700'}>
                          {item.estimatedFontHeightMm} mm
                        </span>
                      ) : (
                        <span className="text-slate-400">N/A</span>
                      )}
                    </td>

                    <td className="py-2.5 px-3 font-mono text-[11px]">
                      <span className={item.confidence >= 90 ? 'text-emerald-700 font-bold' : 'text-amber-700'}>
                        {item.confidence.toFixed(1)}%
                      </span>
                    </td>

                    <td className="py-2.5 px-3 whitespace-nowrap">
                      {getStatusBadge(item.status)}
                    </td>

                    <td className="py-2.5 px-3 text-right whitespace-nowrap">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          if (onEditDeclaration) onEditDeclaration(item);
                        }}
                        className="text-slate-500 hover:text-blue-600 p-1 rounded hover:bg-slate-100 transition"
                        title="Inspector override"
                      >
                        <Edit3 className="h-3.5 w-3.5" />
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

