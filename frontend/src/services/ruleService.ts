import { apiClient } from './apiClient';
import { ComplianceRule } from '../types';
import { defaultComplianceRules } from '../data/complianceRules';

let persistentRules: ComplianceRule[] = [...defaultComplianceRules];

export const ruleService = {
  async getRules(params?: { search?: string; severity?: string; active?: boolean }): Promise<ComplianceRule[]> {
    try {
      return await apiClient.get<ComplianceRule[]>('/rules', params as any);
    } catch {
      let filtered = [...persistentRules];
      if (params?.search) {
        const q = params.search.toLowerCase();
        filtered = filtered.filter(
          (r) =>
            r.ruleId.toLowerCase().includes(q) ||
            r.name.toLowerCase().includes(q) ||
            r.statutoryClause.toLowerCase().includes(q) ||
            r.field.toLowerCase().includes(q)
        );
      }
      if (params?.severity && params.severity !== 'ALL') {
        filtered = filtered.filter((r) => r.severity === params.severity);
      }
      if (params?.active !== undefined) {
        filtered = filtered.filter((r) => r.active === params.active);
      }
      return filtered;
    }
  },

  async createRule(newRule: ComplianceRule): Promise<ComplianceRule> {
    try {
      return await apiClient.post<ComplianceRule>('/rules', newRule);
    } catch {
      persistentRules = [newRule, ...persistentRules];
      return newRule;
    }
  },

  async updateRule(ruleId: string, updates: Partial<ComplianceRule>): Promise<ComplianceRule | null> {
    try {
      return await apiClient.put<ComplianceRule>(`/rules/${ruleId}`, updates);
    } catch {
      let updated: ComplianceRule | null = null;
      persistentRules = persistentRules.map((r) => {
        if (r.ruleId === ruleId) {
          updated = { ...r, ...updates };
          return updated;
        }
        return r;
      });
      return updated;
    }
  },

  async deleteRule(ruleId: string): Promise<boolean> {
    try {
      await apiClient.delete(`/rules/${ruleId}`);
      return true;
    } catch {
      persistentRules = persistentRules.filter((r) => r.ruleId !== ruleId);
      return true;
    }
  }
};

