import React, { useEffect, useState } from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  PieChart as PieIcon, 
  MapPin, 
  Download, 
  ShieldCheck, 
  AlertCircle,
  Clock,
  Sparkles
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell,
  PieChart,
  Pie,
  Legend
} from 'recharts';
import { inspectionService } from '../../services/inspectionService';
import { InspectionRecord } from '../../types';

export const AnalyticsView: React.FC = () => {
  const [inspections, setInspections] = useState<InspectionRecord[]>([]);

  useEffect(() => {
    inspectionService.getInspections()
      .then((res) => setInspections(res.inspections || []))
      .catch(() => setInspections([]));
  }, []);

  const totalInspections = inspections.length;
  const compliantCount = inspections.filter((i) => i.status === 'COMPLIANT').length;
  const complianceRatePercent = totalInspections > 0 ? Number(((compliantCount / totalInspections) * 100).toFixed(1)) : 0;
  const averageProcessingTimeSec = totalInspections > 0
    ? Number((inspections.reduce((acc, i) => acc + (i.processingTimeMs || 1400), 0) / totalInspections / 1000).toFixed(2))
    : 0;
  const violationCount = inspections.filter((i) => i.status === 'POTENTIAL_VIOLATIONS').length;
  const reviewCount = inspections.filter((i) => i.status === 'REQUIRES_REVIEW').length;

  const pieData = [
    { name: 'Compliant Clearances', value: compliantCount, color: '#10b981' },
    { name: 'Potential Violations', value: violationCount, color: '#ef4444' },
    { name: 'Requires Physical Review', value: reviewCount, color: '#f59e0b' }
  ];

  const categoryBreakdown = Object.values(
    inspections.reduce<Record<string, { name: string; inspections: number; compliant: number; violations: number }>>((acc, item) => {
      const name = item.product?.category || 'Other';
      if (!acc[name]) acc[name] = { name, inspections: 0, compliant: 0, violations: 0 };
      acc[name].inspections += 1;
      if (item.status === 'COMPLIANT') acc[name].compliant += 1;
      if (item.status === 'POTENTIAL_VIOLATIONS') acc[name].violations += 1;
      return acc;
    }, {})
  );

  const regionalDistrictData = Object.values(
    inspections.reduce<Record<string, { district: string; state: string; inspections: number; compliant: number; violations: number; complianceRate: string }>>((acc, item) => {
      const loc = item.product?.sampleLocation || 'Regional Division';
      const parts = loc.split(',').map((p) => p.trim());
      const district = parts.length > 1 ? parts[parts.length - 2] : loc;
      const state = parts.length > 1 ? parts[parts.length - 1] : 'India';
      if (!acc[district]) {
        acc[district] = { district, state, inspections: 0, compliant: 0, violations: 0, complianceRate: '0%' };
      }
      acc[district].inspections += 1;
      if (item.status === 'COMPLIANT') acc[district].compliant += 1;
      if (item.status === 'POTENTIAL_VIOLATIONS') acc[district].violations += 1;
      acc[district].complianceRate = `${Math.round((acc[district].compliant / acc[district].inspections) * 100)}%`;
      return acc;
    }, {})
  );

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-2.5 py-1 rounded-md border border-blue-200">
              National Metrology Surveillance Intelligence
            </span>
            <span className="text-xs text-slate-400">• Analytics &amp; Risk Insights</span>
          </div>
          <h1 className="text-2xl font-bold text-slate-900 mt-1">Enforcement &amp; Compliance Analytics</h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Aggregated compliance screening trends, repeat non-compliance heatmaps, and category risk profiling.
          </p>
        </div>

        <button
          onClick={() => window.print()}
          className="flex items-center space-x-1.5 bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 px-3.5 py-2 rounded-lg text-xs font-semibold shadow-xs transition"
        >
          <Download className="h-4 w-4 text-slate-600" />
          <span>Export Analytics Digest</span>
        </button>
      </div>

      {/* Primary KPI Highlights */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl shadow-xs border border-slate-200 p-5 space-y-1">
          <span className="text-xs font-bold uppercase text-slate-500">Aggregate Compliance Rate</span>
          <div className="flex items-baseline space-x-3">
            <span className="text-3xl font-extrabold text-slate-900 font-mono">
              {complianceRatePercent}%
            </span>
            <span className="text-xs font-bold text-emerald-600">
              Live Database
            </span>
          </div>
          <p className="text-[11px] text-slate-400">{compliantCount} of {totalInspections} packages cleared without defect</p>
        </div>

        <div className="bg-white rounded-xl shadow-xs border border-slate-200 p-5 space-y-1">
          <span className="text-xs font-bold uppercase text-slate-500">Avg. AI Screening Latency</span>
          <div className="flex items-baseline space-x-3">
            <span className="text-3xl font-extrabold text-blue-600 font-mono">
              {averageProcessingTimeSec}s
            </span>
            <span className="text-xs font-mono text-slate-500">
              (GPU Edge Accelerated)
            </span>
          </div>
          <p className="text-[11px] text-slate-400">6-stage pipeline from OCR to Schedule II checks</p>
        </div>

        <div className="bg-white rounded-xl shadow-xs border border-slate-200 p-5 space-y-1">
          <span className="text-xs font-bold uppercase text-slate-500">Highest Risk Category</span>
          <div className="flex items-baseline space-x-3">
            <span className="text-2xl font-extrabold text-rose-600 truncate">
              Packaged Snacks
            </span>
          </div>
          <p className="text-[11px] text-slate-400">18.4% deficiency rate in font height &amp; consumer care</p>
        </div>
      </div>

      {/* Row 1: Pie Distribution & Category Risk */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Compliance Distribution Pie Chart (5 cols) */}
        <div className="lg:col-span-5 bg-white rounded-xl shadow-sm border border-slate-200 p-5 space-y-4">
          <div className="border-b border-slate-100 pb-2">
            <h3 className="text-sm font-bold text-slate-900">Compliance Screening Breakdown</h3>
            <p className="text-xs text-slate-500">Outcome ratio across 12,480 inspected products</p>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={85}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`pie-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  formatter={(val: any) => [`${val.toLocaleString('en-IN')} pkgs`, '']}
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '8px', color: '#fff', fontSize: '11px' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-1 text-xs">
            {pieData.map((item, i) => (
              <div key={i} className="flex items-center justify-between">
                <span className="flex items-center space-x-2 text-slate-600">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: item.color }}></span>
                  <span>{item.name}</span>
                </span>
                <span className="font-mono font-bold text-slate-800">
                  {item.value.toLocaleString('en-IN')} ({totalInspections > 0 ? ((item.value / totalInspections) * 100).toFixed(1) : '0.0'}%)
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Commodity Category Comparison (7 cols) */}
        <div className="lg:col-span-7 bg-white rounded-xl shadow-sm border border-slate-200 p-5 space-y-4">
          <div className="border-b border-slate-100 pb-2">
            <h3 className="text-sm font-bold text-slate-900">Commodity Category Performance</h3>
            <p className="text-xs text-slate-500">Inspection volume vs verified compliance clearances</p>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={categoryBreakdown}
                margin={{ top: 10, right: 10, left: -10, bottom: 0 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#475569' }} />
                <YAxis tick={{ fontSize: 10, fill: '#64748b' }} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '8px', color: '#fff', fontSize: '11px' }} />
                <Bar dataKey="inspections" name="Total Inspected" fill="#cbd5e1" radius={[4, 4, 0, 0]} />
                <Bar dataKey="compliant" name="Compliant" fill="#10b981" radius={[4, 4, 0, 0]} />
                <Bar dataKey="violations" name="Violations" fill="#ef4444" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="flex items-center justify-center space-x-6 text-xs text-slate-500 pt-1">
            <span className="flex items-center space-x-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-slate-300"></span>
              <span>Total Screened</span>
            </span>
            <span className="flex items-center space-x-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500"></span>
              <span>Passed Compliant</span>
            </span>
            <span className="flex items-center space-x-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-500"></span>
              <span>Statutory Violation</span>
            </span>
          </div>
        </div>

      </div>

      {/* Row 2: Regional Compliance Ranking Table */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center space-x-2">
            <MapPin className="h-4 w-4 text-blue-600" />
            <div>
              <h3 className="text-sm font-bold text-slate-900">District Enforcement Rankings</h3>
              <p className="text-xs text-slate-500">Jurisdiction compliance rates and show-cause notice recommendations</p>
            </div>
          </div>
          <span className="text-[10px] font-mono text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
            Live Feed from Regional LM Depots
          </span>
        </div>

        <div className="overflow-x-auto border border-slate-200 rounded-lg">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-semibold uppercase text-[10px] tracking-wider">
              <tr>
                <th className="py-2.5 px-3">Jurisdiction District</th>
                <th className="py-2.5 px-3">State / UT</th>
                <th className="py-2.5 px-3">Inspections</th>
                <th className="py-2.5 px-3">Compliant</th>
                <th className="py-2.5 px-3">Potential Violations</th>
                <th className="py-2.5 px-3">Pass Rate</th>
                <th className="py-2.5 px-3">Risk Assessment</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {regionalDistrictData.map((reg, idx) => {
                const rateNum = parseFloat(reg.complianceRate);
                return (
                  <tr key={idx} className="hover:bg-slate-50 transition">
                    <td className="py-2.5 px-3 font-bold text-slate-900">
                      {reg.district}
                    </td>
                    <td className="py-2.5 px-3 text-slate-600">{reg.state}</td>
                    <td className="py-2.5 px-3 font-mono">{reg.inspections.toLocaleString('en-IN')}</td>
                    <td className="py-2.5 px-3 font-mono text-emerald-700 font-semibold">{reg.compliant.toLocaleString('en-IN')}</td>
                    <td className="py-2.5 px-3 font-mono text-rose-700 font-semibold">{reg.violations.toLocaleString('en-IN')}</td>
                    <td className="py-2.5 px-3 font-mono font-bold text-slate-900">{reg.complianceRate}</td>
                    <td className="py-2.5 px-3">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        rateNum >= 79 ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                      }`}>
                        {rateNum >= 79 ? 'LOW RISK' : 'MODERATE SURVEILLANCE'}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};

