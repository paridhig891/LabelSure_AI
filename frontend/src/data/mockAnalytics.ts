export interface AnalyticsSummary {
  totalInspections: number;
  compliantCount: number;
  potentialViolationsCount: number;
  requiresReviewCount: number;
  complianceRatePercent: number;
  averageProcessingTimeSec: number;
}

export const mockAnalyticsSummary: AnalyticsSummary = {
  totalInspections: 12480,
  compliantCount: 9845,
  potentialViolationsCount: 1764,
  requiresReviewCount: 871,
  complianceRatePercent: 78.9,
  averageProcessingTimeSec: 1.58
};

export const inspectionTrendData = [
  { month: 'May 2026', total: 1420, compliant: 1110, violations: 210, review: 100 },
  { month: 'Jun 2026', total: 1680, compliant: 1320, violations: 245, review: 115 },
  { month: 'Jul 2026', total: 1950, compliant: 1540, violations: 275, review: 135 },
  { month: 'Aug 2026', total: 2210, compliant: 1750, violations: 310, review: 150 },
  { month: 'Sep 2026', total: 2490, compliant: 1975, violations: 345, review: 170 },
  { month: 'Oct 2026', total: 2730, compliant: 2150, violations: 379, review: 201 }
];

export const violationCategoryData = [
  { category: 'Missing Mandatory Declaration', count: 642, color: '#ef4444' },
  { category: 'Consumer Care Details', count: 485, color: '#f97316' },
  { category: 'Net Quantity & Font Height', count: 398, color: '#f59e0b' },
  { category: 'MRP & Tax Formatting', count: 284, color: '#eab308' },
  { category: 'Date Declaration Code', count: 212, color: '#06b6d4' },
  { category: 'Placement & Conspicuity', count: 176, color: '#8b5cf6' },
  { category: 'Readability / Glare Issue', count: 124, color: '#64748b' }
];

export const regionalDistrictData = [
  { district: 'Bhopal Central & Industrial', state: 'Madhya Pradesh', inspections: 2430, compliant: 1950, violations: 340, complianceRate: '80.2%' },
  { district: 'Indore Commercial Hub', state: 'Madhya Pradesh', inspections: 3120, compliant: 2465, violations: 460, complianceRate: '79.0%' },
  { district: 'Jabalpur Division', state: 'Madhya Pradesh', inspections: 1540, compliant: 1220, violations: 215, complianceRate: '79.2%' },
  { district: 'Gwalior Chambal Area', state: 'Madhya Pradesh', inspections: 1380, compliant: 1060, violations: 210, complianceRate: '76.8%' },
  { district: 'Ujjain & Dewas Belt', state: 'Madhya Pradesh', inspections: 1150, compliant: 910, violations: 160, complianceRate: '79.1%' },
  { district: 'Delhi Central & North', state: 'NCT of Delhi', inspections: 1620, compliant: 1290, violations: 225, complianceRate: '79.6%' },
  { district: 'Mumbai Retail & Suburbs', state: 'Maharashtra', inspections: 1240, compliant: 950, violations: 194, complianceRate: '76.6%' }
];

export const categoryBreakdown = [
  { name: 'Food & Confectionery', inspections: 4820, compliant: 3950, violations: 620 },
  { name: 'Snacks & Namkeen', inspections: 2940, compliant: 2180, violations: 540 },
  { name: 'Cosmetics & Personal Care', inspections: 1840, compliant: 1410, violations: 290 },
  { name: 'Edible Oils & Dairy', inspections: 1680, compliant: 1380, violations: 190 },
  { name: 'Household & Detergents', inspections: 1200, compliant: 925, violations: 164 }
];

