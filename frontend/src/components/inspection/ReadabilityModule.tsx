import React from 'react';
import { Type, AlertTriangle, CheckCircle2, ShieldCheck, Ruler, Info } from 'lucide-react';
import { DeclarationItem } from '../../types';

interface ReadabilityModuleProps {
  declarations: DeclarationItem[];
}

export const ReadabilityModule: React.FC<ReadabilityModuleProps> = ({ declarations }) => {
  const fontEligibleItems = declarations.filter((d) => d.estimatedFontHeightMm !== undefined);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
        <div className="flex items-center space-x-2">
          <Ruler className="h-4 w-4 text-blue-600" />
          <div>
            <h3 className="text-sm font-bold text-slate-900">Readability &amp; Numeral Height Analysis</h3>
            <p className="text-xs text-slate-500">
              Automated character height screening under Legal Metrology Rule 7 (Schedule II)
            </p>
          </div>
        </div>
        <span className="text-[10px] bg-amber-50 text-amber-800 border border-amber-200 px-2.5 py-0.5 rounded font-bold">
          Estimation Feature
        </span>
      </div>

      {/* Mandatory Physical Measurement Notice (Section 18) */}
      <div className="bg-amber-50/80 border border-amber-200/90 rounded-lg p-3 flex items-start space-x-2.5 text-xs text-amber-900">
        <AlertTriangle className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
        <p className="text-[11px] leading-relaxed">
          <strong>Screening Estimation Notice:</strong> Character height estimates are computed via camera pixel pitch calibration and optical gradient edge detection. Ordinary photographs are subject to perspective distortion and curvature glare. Physical verification using a certified optical micrometer or vernier scale is required for formal compounding or court enforcement under the Legal Metrology Act, 2009.
        </p>
      </div>

      {/* Table of Font Evaluations */}
      <div className="overflow-x-auto border border-slate-200 rounded-lg">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 uppercase text-[10px] font-semibold tracking-wider">
            <tr>
              <th className="py-2.5 px-3">Declaration Field</th>
              <th className="py-2.5 px-3">Detected Text</th>
              <th className="py-2.5 px-3">Est. Height (mm)</th>
              <th className="py-2.5 px-3">Statutory Min (mm)</th>
              <th className="py-2.5 px-3">Readability</th>
              <th className="py-2.5 px-3">Screening Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {fontEligibleItems.map((item) => {
              const isBelowThreshold =
                item.minStatutoryHeightMm &&
                item.estimatedFontHeightMm &&
                item.estimatedFontHeightMm < item.minStatutoryHeightMm;

              return (
                <tr key={item.id} className="hover:bg-slate-50 transition">
                  <td className="py-2.5 px-3 font-semibold text-slate-900">
                    {item.field}
                  </td>

                  <td className="py-2.5 px-3 font-mono text-[11px] text-slate-700 max-w-xs truncate">
                    {item.detectedValue}
                  </td>

                  <td className="py-2.5 px-3 font-mono font-bold text-xs">
                    <span className={isBelowThreshold ? 'text-rose-600' : 'text-slate-800'}>
                      {item.estimatedFontHeightMm?.toFixed(1)} mm
                    </span>
                  </td>

                  <td className="py-2.5 px-3 font-mono text-[11px] text-slate-500">
                    {item.minStatutoryHeightMm ? `${item.minStatutoryHeightMm.toFixed(1)} mm` : 'N/A'}
                  </td>

                  <td className="py-2.5 px-3">
                    <div className="flex items-center space-x-1.5">
                      <div className="w-16 bg-slate-100 h-1.5 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            (item.readabilityScore || 90) >= 80 ? 'bg-emerald-500' : 'bg-amber-500'
                          }`}
                          style={{ width: `${item.readabilityScore || 90}%` }}
                        ></div>
                      </div>
                      <span className="font-mono text-[10px] text-slate-600">
                        {item.readabilityScore || 90}%
                      </span>
                    </div>
                  </td>

                  <td className="py-2.5 px-3 whitespace-nowrap">
                    {isBelowThreshold ? (
                      <span className="inline-flex items-center space-x-1 text-rose-700 bg-rose-50 border border-rose-200 px-2 py-0.5 rounded text-[10px] font-bold">
                        <AlertTriangle className="h-3 w-3 text-rose-600" />
                        <span>SUB-STATUTORY</span>
                      </span>
                    ) : (item.readabilityScore || 90) < 80 ? (
                      <span className="inline-flex items-center space-x-1 text-amber-700 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded text-[10px] font-bold">
                        <AlertTriangle className="h-3 w-3 text-amber-600" />
                        <span>NEEDS REVIEW</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center space-x-1 text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded text-[10px] font-bold">
                        <CheckCircle2 className="h-3 w-3 text-emerald-600" />
                        <span>COMPLIANT</span>
                      </span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

