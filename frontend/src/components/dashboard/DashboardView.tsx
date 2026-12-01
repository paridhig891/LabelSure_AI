import React, { useState, useEffect } from 'react';
import { 
  CheckCircle2, 
  AlertCircle, 
  AlertTriangle, 
  ScanLine, 
  TrendingUp, 
  MapPin, 
  Clock, 
  ArrowRight, 
  ShieldCheck, 
  ChevronRight, 
  RefreshCw,
  Search,
  SlidersHorizontal,
  ExternalLink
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
  Cell
} from 'recharts';
import { InspectionRecord } from '../../types';
import { analyticsService } from '../../services/analyticsService';
import { PageHeader } from '../common/PageHeader';

interface DashboardViewProps {
  inspections: InspectionRecord[];
  onNavigate: (view: string) => void;
  onSelectInspection: (inspection: InspectionRecord) => void;
  onLaunchDemoScenario: (scenario: 'compliant' | 'violations' | 'review') => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  inspections,
  onNavigate,
  onSelectInspection,
  onLaunchDemoScenario
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('ALL');

  // Derive all metrics dynamically from the actual inspections state!
  const totalCount = inspections.length;
  const compliantCount = inspections.filter((i) => i.status === 'COMPLIANT').length;
  const violationCount = inspections.filter((i) => i.status === 'POTENTIAL_VIOLATIONS').length;
  const reviewCount = inspections.filter((i) => i.status === 'REQUIRES_REVIEW').length;
  const complianceRate = totalCount > 0 ? ((compliantCount / totalCount) * 100).toFixed(1) : '0.0';

  const [inspectionTrendData, setInspectionTrendData] = useState<any[]>([]);
  const [violationCategoryData, setViolationCategoryData] = useState<any[]>([]);
  const [regionalDistrictData, setRegionalDistrictData] = useState<any[]>([]);

  useEffect(() => {
    const loadAnalytics = async () => {
      try {
        const [trends, categories, regions] = await Promise.all([
          analyticsService.getTrends(),
          analyticsService.getViolationCategories(),
          analyticsService.getRegionalData()
        ]);
        setInspectionTrendData(trends || []);
        setViolationCategoryData(categories || []);
        setRegionalDistrictData(regions || []);
      } catch {
        // Keep empty arrays if backend is unreachable
      }
    };
    loadAnalytics();
  }, [inspections]);

  const filteredInspections = inspections.filter((i) => {
    const matchesSearch =
      i.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      i.product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      i.product.brand.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'ALL' || i.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Page Header */}
      <PageHeader
        category="Directorate Surveillance Intelligence"
        title="National Packaged Commodity Compliance Surveillance"
        subtitle="Real-time statutory screening, violation profiling, and automated Rule 6 & 7 Legal Metrology surveillance metrics."
        actions={
          <button
            onClick={() => onNavigate('new-inspection')}
            className="flex items-center space-x-1.5 bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 px-4 rounded-lg shadow-sm transition text-xs"
          >
            <ScanLine className="h-4 w-4" />
            <span>Start New Inspection</span>
          </button>
        }
      />

      {/* KPI Stats Cards - Dynamically Derived from Live Inspections */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Total Inspections */}
        <div className="bg-white rounded-xl shadow-xs border border-slate-200 p-4 space-y-2">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-bold uppercase tracking-wider">Total Recorded Scans</span>
            <div className="h-8 w-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
              <ScanLine className="h-4 w-4" />
            </div>
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="text-2xl font-extrabold text-slate-900 font-mono">
              {totalCount.toLocaleString('en-IN')}
            </span>
            <span className="text-xs font-bold text-emerald-600 flex items-center">
              <TrendingUp className="h-3 w-3 mr-0.5" /> Live
            </span>
          </div>
          <p className="text-[11px] text-slate-400">Total samples evaluated across retail zones</p>
        </div>

        {/* Compliant Products */}
        <div className="bg-white rounded-xl shadow-xs border border-slate-200 p-4 space-y-2">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-bold uppercase tracking-wider">Compliant Packages</span>
            <div className="h-8 w-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <CheckCircle2 className="h-4 w-4" />
            </div>
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="text-2xl font-extrabold text-emerald-700 font-mono">
              {compliantCount.toLocaleString('en-IN')}
            </span>
            <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-1.5 py-0.5 rounded">
              {complianceRate}%
            </span>
          </div>
          <p className="text-[11px] text-slate-400">Passed Rule 6 &amp; Schedule II checks</p>
        </div>

        {/* Potential Violations */}
        <div className="bg-white rounded-xl shadow-xs border border-slate-200 p-4 space-y-2">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-bold uppercase tracking-wider">Potential Violations</span>
            <div className="h-8 w-8 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center">
              <AlertCircle className="h-4 w-4" />
            </div>
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="text-2xl font-extrabold text-rose-700 font-mono">
              {violationCount.toLocaleString('en-IN')}
            </span>
            <span className="text-xs font-bold text-rose-700 bg-rose-100 px-1.5 py-0.5 rounded">
              {totalCount > 0 ? ((violationCount / totalCount) * 100).toFixed(1) : 0}%
            </span>
          </div>
          <p className="text-[11px] text-slate-400">Show-cause notices recommended</p>
        </div>

        {/* Requires Manual Review */}
        <div className="bg-white rounded-xl shadow-xs border border-slate-200 p-4 space-y-2">
          <div className="flex items-center justify-between text-slate-500">
            <span className="text-xs font-bold uppercase tracking-wider">Requires Review</span>
            <div className="h-8 w-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
              <AlertTriangle className="h-4 w-4" />
            </div>
          </div>
          <div className="flex items-baseline space-x-2">
            <span className="text-2xl font-extrabold text-amber-700 font-mono">
              {reviewCount.toLocaleString('en-IN')}
            </span>
            <span className="text-xs font-bold text-amber-700 bg-amber-100 px-1.5 py-0.5 rounded">
              {totalCount > 0 ? ((reviewCount / totalCount) * 100).toFixed(1) : 0}%
            </span>
          </div>
          <p className="text-[11px] text-slate-400">Glare, low contrast, or curvature issues</p>
        </div>

      </div>

      {/* Main Charts Row: Trend Line & Violation Categories */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Chart A: Inspection Trends Over Time (7 cols) */}
        <div className="lg:col-span-7 bg-white rounded-xl shadow-xs border border-slate-200 p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <h3 className="text-sm font-bold text-slate-900">Surveillance Volume &amp; Compliance Rate</h3>
              <p className="text-xs text-slate-500">Monthly inspection throughput and verified compliance trend</p>
            </div>
            <span className="text-[10px] font-mono text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
              FY 2026 Monthly Log
            </span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={inspectionTrendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorTotal" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="5%" stopColor="#2563eb" stopOpacity={0.25}/>
                    <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorCompliant" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="5%" stopColor="#059669" stopOpacity={0.25}/>
                    <stop offset="95%" stopColor="#059669" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#64748b' }} />
                <YAxis tick={{ fontSize: 11, fill: '#64748b' }} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '8px', color: '#fff', fontSize: '11px' }} 
                />
                <Area type="monotone" dataKey="total" name="Total Scanned" stroke="#2563eb" strokeWidth={2} fillOpacity={1} fill="url(#colorTotal)" />
                <Area type="monotone" dataKey="compliant" name="Compliant" stroke="#059669" strokeWidth={2} fillOpacity={1} fill="url(#colorCompliant)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="flex items-center justify-center space-x-6 text-xs text-slate-500 pt-1">
            <span className="flex items-center space-x-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-blue-600"></span>
              <span>Total Inspected Commodities</span>
            </span>
            <span className="flex items-center space-x-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-600"></span>
              <span>Compliant Clearances</span>
            </span>
          </div>
        </div>

        {/* Chart B: Top Violation Categories (5 cols) */}
        <div className="lg:col-span-5 bg-white rounded-xl shadow-xs border border-slate-200 p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <h3 className="text-sm font-bold text-slate-900">Prevalent Non-Compliance Clauses</h3>
              <p className="text-xs text-slate-500">Distribution of defects under PCR 2011</p>
            </div>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                layout="vertical"
                data={violationCategoryData.slice(0, 5)}
                margin={{ top: 5, right: 20, left: 20, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                <XAxis type="number" tick={{ fontSize: 10, fill: '#64748b' }} />
                <YAxis dataKey="category" type="category" tick={{ fontSize: 10, fill: '#475569' }} width={115} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '8px', color: '#fff', fontSize: '11px' }} />
                <Bar dataKey="count" name="Violations" radius={[0, 4, 4, 0]}>
                  {violationCategoryData.slice(0, 5).map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <p className="text-[11px] text-slate-500 text-center">
            Leading trigger: <strong>Missing Mandatory Declarations</strong> (Consumer Care &amp; Unit Sale Price).
          </p>
        </div>

      </div>

      {/* Row 3: Active Inspections Data Table with Search & Filter */}
      <div className="bg-white rounded-xl shadow-xs border border-slate-200 p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3">
          <div>
            <h3 className="text-sm font-bold text-slate-900">Recent Surveillance Records</h3>
            <p className="text-xs text-slate-500">Package screening and officer adjudication log</p>
          </div>

          {/* Filter Bar */}
          <div className="flex items-center space-x-2">
            <div className="relative">
              <Search className="h-3.5 w-3.5 absolute left-2.5 top-2.5 text-slate-400" />
              <input
                type="text"
                placeholder="Filter by ID, brand, product..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-8 pr-3 py-1.5 border border-slate-200 rounded-lg text-xs placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-blue-500 w-48 sm:w-56"
              />
            </div>

            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-2.5 py-1.5 border border-slate-200 rounded-lg text-xs font-semibold text-slate-700 bg-white"
            >
              <option value="ALL">All Statuses</option>
              <option value="COMPLIANT">Compliant</option>
              <option value="POTENTIAL_VIOLATIONS">Violations</option>
              <option value="REQUIRES_REVIEW">Review Needed</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto border border-slate-200 rounded-lg">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-semibold uppercase text-[10px] tracking-wider">
              <tr>
                <th className="py-2.5 px-3">Inspection ID</th>
                <th className="py-2.5 px-3">Commodity &amp; Brand</th>
                <th className="py-2.5 px-3">Sampling Date</th>
                <th className="py-2.5 px-3">Inspecting Officer</th>
                <th className="py-2.5 px-3">Score</th>
                <th className="py-2.5 px-3">Status</th>
                <th className="py-2.5 px-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredInspections.slice(0, 6).map((record) => (
                <tr 
                  key={record.id} 
                  onClick={() => onSelectInspection(record)}
                  className="hover:bg-slate-50/80 cursor-pointer transition"
                >
                  <td className="py-3 px-3 font-mono font-bold text-slate-900">
                    {record.id}
                  </td>

                  <td className="py-3 px-3">
                    <p className="font-semibold text-slate-900 text-xs">{record.product.name}</p>
                    <p className="text-[10px] text-slate-500">{record.product.brand}</p>
                  </td>

                  <td className="py-3 px-3 text-slate-600 font-mono text-[11px] whitespace-nowrap">
                    {new Date(record.inspectionDate).toLocaleDateString('en-IN', {
                      day: '2-digit',
                      month: 'short',
                      year: 'numeric'
                    })}
                  </td>

                  <td className="py-3 px-3 text-slate-700 text-xs whitespace-nowrap">
                    {record.inspectorName.split('(')[0]}
                  </td>

                  <td className="py-3 px-3 font-mono font-bold text-xs">
                    <span className={record.overallScore >= 85 ? 'text-emerald-700' : record.overallScore >= 75 ? 'text-amber-700' : 'text-rose-700'}>
                      {record.overallScore}%
                    </span>
                  </td>

                  <td className="py-3 px-3 whitespace-nowrap">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${
                      record.status === 'COMPLIANT'
                        ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                        : record.status === 'POTENTIAL_VIOLATIONS'
                        ? 'bg-rose-50 text-rose-800 border-rose-300'
                        : 'bg-amber-50 text-amber-800 border-amber-300'
                    }`}>
                      {record.status === 'COMPLIANT' ? 'COMPLIANT' : 
                       record.status === 'POTENTIAL_VIOLATIONS' ? 'POTENTIAL VIOLATION' : 'NEEDS REVIEW'}
                    </span>
                  </td>

                  <td className="py-3 px-3 text-right whitespace-nowrap">
                    <span className="text-xs font-semibold text-blue-600 hover:text-blue-800">
                      Open Record →
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Row 4: Regional District Jurisdiction Grid */}
      <div className="bg-white rounded-xl shadow-xs border border-slate-200 p-5 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center space-x-2">
            <MapPin className="h-4 w-4 text-blue-600" />
            <div>
              <h3 className="text-sm font-bold text-slate-900">Regional District Enforcement Performance</h3>
              <p className="text-xs text-slate-500">Legal Metrology field monitoring across active jurisdiction depots</p>
            </div>
          </div>
          <span className="text-[11px] font-mono text-slate-500 bg-slate-100 px-2.5 py-1 rounded">
            Central Zone Feeds
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {regionalDistrictData.slice(0, 6).map((region, idx) => (
            <div key={idx} className="p-3.5 bg-slate-50 rounded-lg border border-slate-200 space-y-2 text-xs">
              <div className="flex items-start justify-between">
                <div>
                  <h4 className="font-bold text-slate-900">{region.district}</h4>
                  <p className="text-[10px] text-slate-500">{region.state}</p>
                </div>
                <span className="font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded text-[11px] font-mono">
                  {region.complianceRate}
                </span>
              </div>

              <div className="flex items-center justify-between text-[11px] text-slate-600 pt-1 border-t border-slate-200">
                <span>Total: <strong>{region.inspections}</strong></span>
                <span className="text-emerald-700">Pass: <strong>{region.compliant}</strong></span>
                <span className="text-rose-700">Violations: <strong>{region.violations}</strong></span>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
