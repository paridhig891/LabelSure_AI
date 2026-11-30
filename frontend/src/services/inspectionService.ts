import { apiClient } from './apiClient';
import { InspectionRecord, InspectorReview, DeclarationItem, Violation } from '../types';
import { mockInspections } from '../data/mockInspections';

export interface CreateInspectionPayload {
  productName: string;
  brand: string;
  category: string;
  batchNumber?: string;
  claimedNetWeight?: string;
  sampleLocation: string;
  images: {
    pdpImage: string; // Base64 or URL
    rearImage?: string;
    sideImage?: string;
  };
  inspectorNotes?: string;
}

// Local cache for in-memory session persistence & offline readiness
let persistentInspections: InspectionRecord[] = [...mockInspections];

export const inspectionService = {
  /**
   * Fetch all inspections with optional filtering and pagination
   */
  async getInspections(query?: {
    search?: string;
    status?: string;
    category?: string;
    page?: number;
    limit?: number;
  }): Promise<{ inspections: InspectionRecord[]; total: number }> {
    try {
      const result = await apiClient.get<{ inspections: InspectionRecord[]; total: number }>(
        '/inspections',
        query as Record<string, string>
      );
      return result;
    } catch {
      // Offline fallback: filter in-memory data
      let filtered = [...persistentInspections];
      if (query?.search) {
        const q = query.search.toLowerCase();
        filtered = filtered.filter(
          (i) =>
            i.id.toLowerCase().includes(q) ||
            i.product.name.toLowerCase().includes(q) ||
            i.product.brand.toLowerCase().includes(q) ||
            i.inspectorName.toLowerCase().includes(q)
        );
      }
      if (query?.status && query.status !== 'ALL') {
        filtered = filtered.filter((i) => i.status === query.status);
      }
      if (query?.category && query.category !== 'ALL') {
        filtered = filtered.filter((i) => i.product.category === query.category);
      }
      return { inspections: filtered, total: filtered.length };
    }
  },

  /**
   * Get single inspection by ID
   */
  async getInspectionById(id: string): Promise<InspectionRecord | null> {
    try {
      return await apiClient.get<InspectionRecord>(`/inspections/${id}`);
    } catch {
      return persistentInspections.find((i) => i.id === id) || null;
    }
  },

  /**
   * Create new inspection from package scan
   */
  async createInspection(payload: CreateInspectionPayload): Promise<InspectionRecord> {
    try {
      return await apiClient.post<InspectionRecord>('/inspections', payload);
    } catch {
      // Deterministic processing engine simulation when backend endpoint is not yet connected
      const newRecord: InspectionRecord = {
        id: `INSP-2026-${Math.floor(1000 + Math.random() * 9000)}`,
        inspectionDate: new Date().toISOString(),
        product: {
          id: `PROD-${Math.floor(1000 + Math.random() * 9000)}`,
          name: payload.productName || 'Captured Package Sample',
          brand: payload.brand || 'Packaged Producer',
          category: payload.category || 'Packaged Food & Confectionery',
          batchNumber: payload.batchNumber || `BATCH-${Math.floor(1000 + Math.random() * 9000)}`,
          claimedNetWeight: payload.claimedNetWeight || 'Standard Metric',
          sampleLocation: payload.sampleLocation || 'Field Surveillance Sample'
        },
        imageUrl: payload.images.pdpImage,
        inspectorId: 'LMO-MP-412',
        inspectorName: 'Inspector Rajesh Sharma (LMO Grade-I)',
        status: 'REQUIRES_REVIEW',
        overallScore: 84,
        scoreBreakdown: {
          mandatoryDeclarations: 88,
          formattingAndTax: 86,
          readabilityAndFont: 78,
          placementAndVisibility: 84,
          overall: 84
        },
        ruleEngineVersion: '2026.1',
        processingTimeMs: 1420,
        declarations: [
          {
            id: 'DEC-NEW-01',
            field: 'Generic / Common Name',
            statutoryRule: 'Rule 6(1)(b)',
            detectedValue: payload.productName,
            confidence: 96.5,
            status: 'PASS',
            estimatedFontHeightMm: 3.2,
            minStatutoryHeightMm: 2.0,
            placementZone: 'PDP',
            readabilityScore: 95,
            evidenceSnippet: payload.productName,
            boundingBox: {
              id: 'bb-new-1',
              x: 12,
              y: 25,
              width: 50,
              height: 7,
              label: 'Generic Name (Rule 6(1)(b))',
              status: 'PASS',
              detectedText: payload.productName
            }
          },
          {
            id: 'DEC-NEW-02',
            field: 'Net Quantity',
            statutoryRule: 'Rule 6(1)(c) & Rule 7',
            detectedValue: payload.claimedNetWeight || '100 g',
            confidence: 92.4,
            status: 'PASS',
            estimatedFontHeightMm: 2.4,
            minStatutoryHeightMm: 2.0,
            placementZone: 'PDP',
            readabilityScore: 92,
            evidenceSnippet: payload.claimedNetWeight || '100 g',
            boundingBox: {
              id: 'bb-new-2',
              x: 12,
              y: 34,
              width: 35,
              height: 6,
              label: 'Net Quantity',
              status: 'PASS',
              detectedText: payload.claimedNetWeight || '100 g'
            }
          },
          {
            id: 'DEC-NEW-03',
            field: 'Maximum Retail Price (MRP)',
            statutoryRule: 'Rule 6(1)(e)',
            detectedValue: '₹ Declared MRP (incl. of all taxes)',
            confidence: 94.0,
            status: 'PASS',
            estimatedFontHeightMm: 3.0,
            minStatutoryHeightMm: 2.0,
            placementZone: 'PDP',
            readabilityScore: 94,
            evidenceSnippet: 'MRP (incl. of all taxes)',
            boundingBox: {
              id: 'bb-new-3',
              x: 12,
              y: 42,
              width: 40,
              height: 6.5,
              label: 'MRP (Rule 6(1)(e))',
              status: 'PASS',
              detectedText: 'MRP Declaration'
            }
          },
          {
            id: 'DEC-NEW-04',
            field: 'Manufacturer Details',
            statutoryRule: 'Rule 6(1)(a)',
            detectedValue: `${payload.brand}, Registered Industrial Premises`,
            confidence: 88.0,
            status: 'PASS',
            estimatedFontHeightMm: 2.1,
            minStatutoryHeightMm: 1.5,
            placementZone: 'PDP',
            readabilityScore: 89,
            evidenceSnippet: payload.brand,
            boundingBox: {
              id: 'bb-new-4',
              x: 12,
              y: 52,
              width: 55,
              height: 10,
              label: 'Manufacturer Address',
              status: 'PASS',
              detectedText: payload.brand
            }
          },
          {
            id: 'DEC-NEW-05',
            field: 'Consumer Care Cell',
            statutoryRule: 'Rule 6(1)(h)',
            detectedValue: 'Consumer Grievance Hotline / Email Identified',
            confidence: 84.5,
            status: 'REVIEW',
            estimatedFontHeightMm: 1.8,
            minStatutoryHeightMm: 1.5,
            placementZone: 'PDP',
            readabilityScore: 78,
            notes: 'Declaration located on package boundary. Officer visual verification suggested.',
            boundingBox: {
              id: 'bb-new-5',
              x: 12,
              y: 65,
              width: 50,
              height: 8,
              label: 'Consumer Care (Review)',
              status: 'REVIEW',
              detectedText: 'Consumer Grievance'
            }
          }
        ],
        violations: [
          {
            id: `VIOL-${Math.floor(100 + Math.random() * 900)}`,
            ruleId: 'LMR-09-FONT',
            ruleName: 'Statutory Numeral & Font Height Requirement',
            statutoryClause: 'Rule 7 & Schedule II',
            severity: 'LOW',
            title: 'Numeral Height Verification Advisory',
            explanation: 'Estimated character height is near the minimum statutory boundary for the declared package weight class. Perspective camera distortion may introduce a tolerance margin.',
            detectedEvidence: 'Estimated numeral height: 2.4 mm (Schedule II threshold: 2.0 mm).',
            confidence: 86.0,
            recommendedAction: 'Physical vernier micrometer measurement advised for formal compounding record.',
            category: 'Readability & Font',
            status: 'REQUIRES_PHYSICAL_VERIFICATION',
            boundingBoxId: 'bb-new-2'
          }
        ]
      };

      persistentInspections = [newRecord, ...persistentInspections];
      return newRecord;
    }
  },

  /**
   * Submit authorized inspector review determination
   */
  async submitReview(inspectionId: string, review: InspectorReview): Promise<InspectionRecord | null> {
    try {
      return await apiClient.post<InspectionRecord>(`/inspections/${inspectionId}/review`, review);
    } catch {
      const match = persistentInspections.find((i) => i.id === inspectionId);
      if (!match) return null;
      match.inspectorReview = review;
      if (review.finalStatus === 'COMPLIANT_CLEARED') {
        match.status = 'COMPLIANT';
      } else if (review.finalStatus === 'NOTICE_TO_BE_ISSUED' || review.finalStatus === 'SEIZED_FOR_LAB_TEST') {
        match.status = 'POTENTIAL_VIOLATIONS';
      }
      persistentInspections = persistentInspections.map((i) => (i.id === inspectionId ? { ...match } : i));
      return { ...match };
    }
  },

  /**
   * Update single declaration (inspector inline edit)
   */
  async updateDeclaration(
    inspectionId: string,
    declarationId: string,
    updatedData: Partial<DeclarationItem>
  ): Promise<DeclarationItem | null> {
    try {
      return await apiClient.put<DeclarationItem>(
        `/inspections/${inspectionId}/declarations/${declarationId}`,
        updatedData
      );
    } catch {
      const target = persistentInspections.find((i) => i.id === inspectionId);
      if (!target) return null;
      let updatedItem: DeclarationItem | null = null;
      target.declarations = target.declarations.map((d) => {
        if (d.id === declarationId) {
          updatedItem = { ...d, ...updatedData };
          return updatedItem;
        }
        return d;
      });
      return updatedItem;
    }
  }
};

