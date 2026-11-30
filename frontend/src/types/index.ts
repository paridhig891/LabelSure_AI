export type UserRole = 'inspector' | 'user';

export interface User {
  id: string;
  name: string;
  badgeNumber: string;
  department: string;
  jurisdiction: string;
  role: UserRole;
  avatarUrl?: string;
  email?: string;
  designation?: string;
  dietaryPreferences?: string[];
}

export type DietaryPreference = 
  | 'vegetarian'
  | 'vegan'
  | 'gluten-free'
  | 'dairy-free'
  | 'halal'
  | 'nut-free'
  | 'low-sugar'
  | 'low-sodium'
  | 'keto';

export interface NutritionalInfo {
  servingSize: string; // e.g. "30 g (3 biscuits)"
  calories: number; // kcal per serving
  totalFat: number; // g
  saturatedFat: number; // g
  transFat: number; // g
  carbohydrates: number; // g
  totalSugar: number; // g
  addedSugar: number; // g
  protein: number; // g
  sodium: number; // mg
  fiber?: number; // g
}

export interface IngredientItem {
  name: string;
  insCode?: string;
  insNumber?: string;
  category: string; // "Sweetener", "Emulsifier", "Preservative", "Base Grain", etc.
  purpose: string;
  plainExplanation: string;
  safetyRating: 'safe' | 'moderate' | 'caution';
  dietarySuitability: {
    vegetarian: boolean;
    vegan: boolean;
    glutenFree: boolean;
  };
}

export interface HealthAlert {
  id: string;
  nutrient: string;
  level: 'HIGH' | 'MODERATE' | 'LOW';
  value: string;
  threshold: string;
  alertType: 'danger' | 'warning' | 'info';
  message: string;
  healthImpact: string;
}

export interface ProductAlternative {
  id: string;
  name: string;
  brand: string;
  category: string;
  calories: number;
  sugar: number;
  sodium: number;
  protein: number;
  healthyHighlight: string;
  dietaryBadges: string[];
}

export interface ConsumptionLogEntry {
  id: string;
  timestamp: string;
  productName: string;
  quantityServings: number;
  totalGrams: number;
  calories: number;
  sugar: number;
  fat: number;
  saturatedFat: number;
  protein: number;
  sodium: number;
}

export interface UserFoodProduct {
  id: string;
  name: string;
  brand: string;
  category: string;
  claimedNetWeight: string;
  imageUrl: string;
  vegClassification: 'veg' | 'non-veg' | 'egg' | 'unknown';
  nutrition: NutritionalInfo;
  ingredients: IngredientItem[];
  healthAlerts: HealthAlert[];
  dietaryFlags: Record<string, boolean>;
  alternatives: ProductAlternative[];
  complianceSummary: {
    score: number;
    status: InspectionStatus;
    mrp: string;
    batchNo: string;
    expiryDate: string;
    manufacturer: string;
    grievanceContact: string;
  };
}

export type DeclarationStatus = 'PASS' | 'POTENTIAL_VIOLATION' | 'REVIEW';
export type SeverityLevel = 'HIGH' | 'MEDIUM' | 'LOW';

export interface BoundingBox {
  id: string;
  x: number; // percentage (0 - 100)
  y: number; // percentage (0 - 100)
  width: number; // percentage
  height: number; // percentage
  label: string;
  status: DeclarationStatus;
  detectedText: string;
}

export interface DeclarationItem {
  id: string;
  field: string;
  statutoryRule: string; // e.g. "Rule 6(1)(a)"
  detectedValue: string;
  confidence: number; // 0 - 100
  status: DeclarationStatus;
  estimatedFontHeightMm?: number;
  minStatutoryHeightMm?: number;
  placementZone?: 'PDP' | 'SIDE_PANEL' | 'REAR_PANEL' | 'TOP_LID';
  readabilityScore?: number; // 0 - 100
  boundingBox?: BoundingBox;
  evidenceSnippet?: string;
  notes?: string;
  inspectorOverride?: {
    status: DeclarationStatus;
    overrideBy: string;
    overrideAt: string;
    reason: string;
  };
}

export interface ComplianceRule {
  ruleId: string;
  name: string;
  statutoryClause: string;
  description: string;
  field: string;
  applicability: string;
  severity: SeverityLevel;
  effectiveFrom: string;
  effectiveUntil?: string;
  source: string;
  active: boolean;
  version: string;
  penaltyClause?: string;
}

export interface Violation {
  id: string;
  ruleId: string;
  ruleName: string;
  statutoryClause: string;
  severity: SeverityLevel;
  title: string;
  explanation: string;
  detectedEvidence: string;
  confidence: number;
  recommendedAction: string;
  category: 'Missing Declaration' | 'MRP & Tax' | 'Net Quantity' | 'Date & Shelf Life' | 'Consumer Care' | 'Readability & Font' | 'Placement';
  status: 'DETECTED' | 'CONFIRMED' | 'OVERRIDDEN' | 'REQUIRES_PHYSICAL_VERIFICATION';
  inspectorNote?: string;
  boundingBoxId?: string;
}

export interface ScoreBreakdown {
  mandatoryDeclarations: number;
  formattingAndTax: number;
  readabilityAndFont: number;
  placementAndVisibility: number;
  overall: number;
}

export interface ProductMetadata {
  id: string;
  name: string;
  brand: string;
  category: string;
  batchNumber?: string;
  claimedNetWeight?: string;
  sampleLocation: string;
}

export interface InspectorReview {
  reviewedBy: string;
  inspectorName: string;
  reviewedAt: string;
  finalStatus: 'COMPLIANT_CLEARED' | 'NOTICE_TO_BE_ISSUED' | 'SEIZED_FOR_LAB_TEST' | 'FURTHER_PHYSICAL_INSPECTION';
  remarks: string;
  noticeSection?: string; // e.g. "Section 36, Legal Metrology Act, 2009"
  digitalSignStamp: string;
}

export type InspectionStatus = 'COMPLIANT' | 'POTENTIAL_VIOLATIONS' | 'REQUIRES_REVIEW';

export interface InspectionRecord {
  id: string;
  inspectionDate: string;
  product: ProductMetadata;
  imageUrl: string;
  imageDimensions?: { width: number; height: number };
  inspectorId: string;
  inspectorName: string;
  status: InspectionStatus;
  overallScore: number;
  scoreBreakdown: ScoreBreakdown;
  declarations: DeclarationItem[];
  violations: Violation[];
  inspectorReview?: InspectorReview;
  ruleEngineVersion: string;
  processingTimeMs: number;
}

export interface ProcessingStage {
  id: string;
  label: string;
  description: string;
  status: 'pending' | 'in_progress' | 'completed' | 'error';
  durationMs?: number;
}

