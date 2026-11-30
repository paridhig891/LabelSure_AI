import { apiClient } from './apiClient';
import { InspectionRecord } from '../types';
import { inspectionService } from './inspectionService';
import { 
  inspectionTrendData, 
  violationCategoryData, 
  regionalDistrictData 
} from '../data/mockAnalytics';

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
    try {
      return await apiClient.get<DashboardMetrics>('/analytics/dashboard');
    } catch {
      // Dynamically derive metrics from active inspections dataset!
      const { inspections } = await inspectionService.getInspections();
      const total = inspections.length;
      const compliant = inspections.filter((i) => i.status === 'COMPLIANT').length;
      const violations = inspections.filter((i) => i.status === 'POTENTIAL_VIOLATIONS').length;
      const review = inspections.filter((i) => i.status === 'REQUIRES_REVIEW').length;
      const rate = total > 0 ? Number(((compliant / total) * 100).toFixed(1)) : 0;

      const avgTime =
        total > 0
          ? Number(
              (
                inspections.reduce((acc, curr) => acc + (curr.processingTimeMs || 1500), 0) /
                total /
                1000
              ).toFixed(2)
            )
          : 1.5;

      return {
        totalInspections: total,
        compliantCount: compliant,
        potentialViolationsCount: violations,
        requiresReviewCount: review,
        complianceRatePercent: rate,
        averageProcessingTimeSec: avgTime
      };
    }
  },

  async getTrends() {
    try {
      return await apiClient.get<any[]>('/analytics/trends');
    } catch {
      return inspectionTrendData;
    }
  },

  async getViolationCategories() {
    try {
      return await apiClient.get<any[]>('/analytics/violation-categories');
    } catch {
      return violationCategoryData;
    }
  },

  async getRegionalData() {
    try {
      return await apiClient.get<any[]>('/analytics/regions');
    } catch {
      return regionalDistrictData;
    }
  }
};

