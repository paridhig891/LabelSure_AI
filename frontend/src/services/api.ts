import { ComplianceRule, InspectionRecord, InspectorReview } from '../types';
import { apiClient } from './apiClient';
import { inspectionService } from './inspectionService';
import { ruleService } from './ruleService';
import { analyticsService } from './analyticsService';

export const apiService = {
  getInspections: async (): Promise<InspectionRecord[]> => {
    const res = await inspectionService.getInspections();
    return res.inspections;
  },

  getInspectionById: async (id: string): Promise<InspectionRecord | undefined> => {
    const res = await inspectionService.getInspectionById(id);
    return res || undefined;
  },

  saveInspection: async (record: InspectionRecord): Promise<InspectionRecord> => {
    return record;
  },

  submitInspectorReview: async (
    inspectionId: string,
    review: InspectorReview
  ): Promise<InspectionRecord | null> => {
    return await inspectionService.submitReview(inspectionId, review);
  },

  getRules: async (): Promise<ComplianceRule[]> => {
    return await ruleService.getRules();
  },

  updateRule: async (ruleId: string, updates: Partial<ComplianceRule>): Promise<ComplianceRule | null> => {
    return await ruleService.updateRule(ruleId, updates);
  },

  createRule: async (newRule: ComplianceRule): Promise<ComplianceRule> => {
    return await ruleService.createRule(newRule);
  },

  getAnalytics: async () => {
    const summary = await analyticsService.getDashboardMetrics();
    const trends = await analyticsService.getTrends();
    const categories = await analyticsService.getViolationCategories();
    const regions = await analyticsService.getRegionalData();
    return { summary, trends, categories, regions };
  },

  checkBackendHealth: async () => {
    return await apiClient.checkHealth();
  }
};
