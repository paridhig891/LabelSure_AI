import { apiClient } from './apiClient';
import { ComplianceRule } from '../types';

export const ruleService = {
  async getRules(params?: { search?: string; severity?: string; active?: boolean }): Promise<ComplianceRule[]> {
    return apiClient.get<ComplianceRule[]>('/rules', params as any);
  },

  async createRule(newRule: ComplianceRule): Promise<ComplianceRule> {
    return apiClient.post<ComplianceRule>('/rules', newRule);
  },

  async updateRule(ruleId: string, updates: Partial<ComplianceRule>): Promise<ComplianceRule | null> {
    return apiClient.put<ComplianceRule>(`/rules/${ruleId}`, updates);
  },

  async deleteRule(ruleId: string): Promise<boolean> {
    await apiClient.delete(`/rules/${ruleId}`);
    return true;
  }
};
