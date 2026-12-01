import { apiClient } from './apiClient';

export interface DashboardMetrics {
  totalInspections: number;
  compliantCount: number;
  potentialViolationsCount: number;
  requiresReviewCount: number;
  complianceRatePercent: number;
  averageProcessingTimeSec: number;
}

export const analyticsService = {
  async getDashboardMetrics(): Promise<DashboardMetrics> {
    return apiClient.get<DashboardMetrics>('/analytics/dashboard');
  },

  async getTrends() {
    return apiClient.get<any[]>('/analytics/trends');
  },

  async getViolationCategories() {
    return apiClient.get<any[]>('/analytics/violation-categories');
  },

  async getRegionalData() {
    return apiClient.get<any[]>('/analytics/regions');
  }
};
