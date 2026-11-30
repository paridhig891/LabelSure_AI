import React, { useState } from 'react';
import { 
  Scale, 
  Search, 
  Filter, 
  Plus, 
  CheckCircle2, 
  AlertTriangle, 
  AlertCircle, 
  Clock, 
  Edit3, 
  ShieldCheck, 
  Info, 
  X,
  FileCheck
} from 'lucide-react';
import { ComplianceRule, SeverityLevel, UserRole } from '../../types';
import { COMPLIANCE_RULES_VERSION, REGULATION_TITLE } from '../../data/complianceRules';
import { PageHeader } from '../common/PageHeader';
import { useToast } from '../common/Toast';

interface RulesManagementViewProps {
  rules: ComplianceRule[];
  onToggleRule: (ruleId: string, currentActive: boolean) => void;
  onAddRule: (rule: ComplianceRule) => void;
  currentRole: UserRole;
}

export const RulesManagementView: React.FC<RulesManagementViewProps> = ({
  rules,
  onToggleRule,
  onAddRule,
  currentRole
}) => {
  const { showToast } = useToast();
  const [searchTerm, setSearchTerm] = useState('');
  const [severityFilter, setSeverityFilter] = useState<'ALL' | SeverityLevel>('ALL');
  const [activeFilter, setActiveFilter] = useState<'ALL' | 'ACTIVE' | 'INACTIVE'>('ALL');
  const [showAddModal, setShowAddModal] = useState(false);

  // New Rule Form State
  const [newRuleId, setNewRuleId] = useState(`LMR-${Math.floor(10 + Math.random() * 90)}-CUSTOM`);
  const [newName, setNewName] = useState('');
  const [newClause, setNewClause] = useState('Rule 6(1)(...)');
  const [newField, setNewField] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newSeverity, setNewSeverity] = useState<SeverityLevel>('HIGH');
  const [newPenalty, setNewPenalty] = useState('Legal Metrology Act 2009 Section 36(1)');

  const filteredRules = rules.filter((r) => {
    const matchesSearch =
      r.ruleId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.statutoryClause.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.field.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesSeverity = severityFilter === 'ALL' || r.severity === severityFilter;
    const matchesActive =
      activeFilter === 'ALL' ||
      (activeFilter === 'ACTIVE' && r.active) ||
      (activeFilter === 'INACTIVE' && !r.active);

    return matchesSearch && matchesSeverity && matchesActive;
  });

  const handleCreateRule = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newField.trim()) {
      showToast('error', 'Validation Error', 'Rule requirement and field name are mandatory.');
      return;
    }

    const created: ComplianceRule = {
      ruleId: newRuleId,
      name: newName,
      statutoryClause: newClause,
      description: newDesc,
      field: newField,
      applicability: 'Pre-Packaged Commodities',
      severity: newSeverity,
      effectiveFrom: new Date().toISOString().split('T')[0],
      source: 'Legal Metrology (Packaged Commodities) Rules, 2011',
      active: true,
      version: COMPLIANCE_RULES_VERSION,
      penaltyClause: newPenalty
    };

    onAddRule(created);
    showToast('success', 'Rule Configured', `Deployed ${created.ruleId} to Rule Engine.`);
    setShowAddModal(false);
    setNewName('');
    setNewDesc('');
    setNewField('');
    setNewRuleId(`LMR-${Math.floor(10 + Math.random() * 90)}-CUSTOM`);
  };

  const handleToggle = (ruleId: string, active: boolean) => {
    onToggleRule(ruleId, active);
    showToast(
      'info',
      active ? 'Rule Deactivated' : 'Rule Activated',
      `Updated active status for ${ruleId}.`
    );
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Page Header */}
      <PageHeader
        category="Statutory Configuration"
        title="Legal Metrology Compliance Rule Engine"
        subtitle={`${REGULATION_TITLE} • Decoupled regulatory rule engine permitting dynamic statutory adjustments without machine learning pipeline retraining.`}
        actions={
          currentRole === 'inspector' ? (
            <button
              onClick={() => setShowAddModal(true)}
              className="flex items-center space-x-1.5 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-xs font-bold shadow-sm transition cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              <span>Configure New Rule</span>
            </button>
          ) : (
            <span className="text-xs text-slate-500 italic bg-slate-100 px-3 py-1.5 rounded-lg border border-slate-200">
              Read-Only View
            </span>
          )
        }
      />

      {/* Engine Architecture Architecture Banner */}
      <div className="bg-gradient-to-r from-slate-900 to-slate-950 text-white rounded-xl p-5 shadow-xs space-y-2 border border-slate-800">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <ShieldCheck className="h-5 w-5 text-blue-400" />
            <h3 className="text-sm font-bold">Rule Engine Version {COMPLIANCE_RULES_VERSION} Active</h3>
          </div>
          <span className="text-[10px] font-mono bg-blue-900/60 text-blue-300 border border-blue-400/30 px-2 py-0.5 rounded">
            PCR-Surveillance-v4
          </span>
        </div>
        <p className="text-xs text-slate-300 max-w-3xl leading-relaxed">
          LabelSure AI strictly decouples OCR text detection from statutory compliance validation logic. When the Department of Consumer Affairs issues gazette notifications revising font minimums or unit price thresholds, administrators can update parameters here in real-time.
        </p>
      </div>

      {/* Search & Filter Bar */}
      <div className="bg-white rounded-xl shadow-xs border border-slate-200 p-4 space-y-3">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 text-xs">
          
          <div className="md:col-span-6 relative">
            <Search className="h-4 w-4 absolute left-3 top-2.5 text-slate-400" />
            <input
              type="text"
              placeholder="Search by Rule ID, Name, Clause (e.g. Rule 6(1)(h)), or Field..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-3 py-2 border border-slate-200 rounded-lg text-xs placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>

          <div className="md:col-span-3">
            <select
              value={severityFilter}
              onChange={(e) => setSeverityFilter(e.target.value as any)}
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs font-semibold text-slate-700 bg-white focus:outline-none focus:ring-1 focus:ring-blue-500"
            >
              <option value="ALL">All Severities</option>
              <option value="HIGH">High Severity</option>
              <option value="MEDIUM">Medium Severity</option>
              <option value="LOW">Low / Screening</option>
            </select>
          </div>

          <div className="md:col-span-3">
            <select
              value={activeFilter}
              onChange={(e) => setActiveFilter(e.target.value as any)}
              className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs font-semibold text-slate-700 bg-white focus:outline-none focus:ring-1 focus:ring-blue-500"
            >
              <option value="ALL">All Rules (Active &amp; Disabled)</option>
              <option value="ACTIVE">Active Rules Only</option>
              <option value="INACTIVE">Deactivated Rules Only</option>
            </select>
          </div>

        </div>
      </div>

      {/* Rules Table */}
      <div className="bg-white rounded-xl shadow-xs border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-semibold uppercase text-[10px] tracking-wider">
              <tr>
                <th className="py-3 px-4">Rule ID</th>
                <th className="py-3 px-4">Statutory Clause &amp; Title</th>
                <th className="py-3 px-4">Field</th>
                <th className="py-3 px-4">Applicability</th>
                <th className="py-3 px-4">Severity</th>
                <th className="py-3 px-4">Effective Date</th>
                <th className="py-3 px-4">Status</th>
                {currentRole === 'inspector' && <th className="py-3 px-4 text-right">Action</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredRules.map((rule) => (
                <tr key={rule.ruleId} className="hover:bg-slate-50/80 transition">
                  <td className="py-3 px-4 font-mono font-bold text-slate-900 whitespace-nowrap">
                    {rule.ruleId}
                  </td>

                  <td className="py-3 px-4 max-w-sm">
                    <div className="flex items-center space-x-1.5 font-bold text-slate-900">
                      <span className="text-blue-600 font-mono text-[11px]">{rule.statutoryClause}:</span>
                      <span>{rule.name}</span>
                    </div>
                    <p className="text-[11px] text-slate-500 mt-0.5 line-clamp-2">{rule.description}</p>
                    {rule.penaltyClause && (
                      <p className="text-[10px] text-slate-400 mt-1 font-mono italic">
                        Penalty: {rule.penaltyClause}
                      </p>
                    )}
                  </td>

                  <td className="py-3 px-4 font-semibold text-slate-800 whitespace-nowrap">
                    {rule.field}
                  </td>

                  <td className="py-3 px-4 text-slate-600 whitespace-nowrap">
                    <span className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded text-[10px]">
                      {rule.applicability}
                    </span>
                  </td>

                  <td className="py-3 px-4 whitespace-nowrap">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${
                      rule.severity === 'HIGH'
                        ? 'bg-rose-50 text-rose-800 border-rose-300'
                        : rule.severity === 'MEDIUM'
                        ? 'bg-amber-50 text-amber-800 border-amber-300'
                        : 'bg-blue-50 text-blue-800 border-blue-300'
                    }`}>
                      {rule.severity}
                    </span>
                  </td>

                  <td className="py-3 px-4 font-mono text-[11px] text-slate-600 whitespace-nowrap">
                    {rule.effectiveFrom}
                  </td>

                  <td className="py-3 px-4 whitespace-nowrap">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                      rule.active
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-slate-100 text-slate-600'
                    }`}>
                      {rule.active ? 'ACTIVE' : 'DISABLED'}
                    </span>
                  </td>

                  {currentRole === 'inspector' && (
                    <td className="py-3 px-4 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => handleToggle(rule.ruleId, rule.active)}
                        className={`px-3 py-1 rounded text-[11px] font-bold transition cursor-pointer ${
                          rule.active
                            ? 'bg-rose-50 text-rose-700 hover:bg-rose-100 border border-rose-200'
                            : 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200'
                        }`}
                      >
                        {rule.active ? 'Disable' : 'Enable'}
                      </button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add New Rule Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full p-6 border border-slate-200 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center space-x-2">
                <Scale className="h-5 w-5 text-blue-600" />
                <h3 className="text-sm font-bold text-slate-900">Configure Compliance Rule</h3>
              </div>
              <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-slate-700">
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleCreateRule} className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-slate-700">Rule ID</label>
                  <input
                    type="text"
                    value={newRuleId}
                    onChange={(e) => setNewRuleId(e.target.value)}
                    className="w-full mt-1 px-2.5 py-1.5 border border-slate-300 rounded font-mono"
                    required
                  />
                </div>
                <div>
                  <label className="font-semibold text-slate-700">Statutory Clause Citation</label>
                  <input
                    type="text"
                    value={newClause}
                    onChange={(e) => setNewClause(e.target.value)}
                    className="w-full mt-1 px-2.5 py-1.5 border border-slate-300 rounded"
                    placeholder="e.g. Rule 6(1)(e)"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="font-semibold text-slate-700">Rule Title</label>
                <input
                  type="text"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  className="w-full mt-1 px-2.5 py-1.5 border border-slate-300 rounded"
                  placeholder="e.g. Front-of-Pack Allergen / E-Commerce MRP Notice"
                  required
                />
              </div>

              <div>
                <label className="font-semibold text-slate-700">Declaration Field Name</label>
                <input
                  type="text"
                  value={newField}
                  onChange={(e) => setNewField(e.target.value)}
                  className="w-full mt-1 px-2.5 py-1.5 border border-slate-300 rounded"
                  placeholder="e.g. Maximum Retail Price (MRP)"
                  required
                />
              </div>

              <div>
                <label className="font-semibold text-slate-700">Statutory Requirement Description</label>
                <textarea
                  rows={2}
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  className="w-full mt-1 p-2 border border-slate-300 rounded"
                  placeholder="Legal description as mandated under Legal Metrology Rules..."
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="font-semibold text-slate-700">Severity Level</label>
                  <select
                    value={newSeverity}
                    onChange={(e) => setNewSeverity(e.target.value as any)}
                    className="w-full mt-1 px-2.5 py-1.5 border border-slate-300 rounded bg-white"
                  >
                    <option value="HIGH">HIGH (Notice Required)</option>
                    <option value="MEDIUM">MEDIUM (Technical Defect)</option>
                    <option value="LOW">LOW (Screening Advisory)</option>
                  </select>
                </div>
                <div>
                  <label className="font-semibold text-slate-700">Penalty Clause</label>
                  <input
                    type="text"
                    value={newPenalty}
                    onChange={(e) => setNewPenalty(e.target.value)}
                    className="w-full mt-1 px-2.5 py-1.5 border border-slate-300 rounded font-mono text-[11px]"
                  />
                </div>
              </div>

              <div className="flex justify-end space-x-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-3 py-1.5 text-slate-600 hover:bg-slate-100 rounded"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded shadow-xs"
                >
                  Save &amp; Deploy Rule
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
