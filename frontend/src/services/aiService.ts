import { BoundingBox, DeclarationItem, InspectionRecord, ProcessingStage, Violation } from '../types';
import { defaultComplianceRules } from '../data/complianceRules';
import { mockInspections } from '../data/mockInspections';

export interface AIServicePipeline {
  extractText: (imageSrc: string) => Promise<{ rawText: string; regions: BoundingBox[] }>;
  extractDeclarations: (rawText: string, regions: BoundingBox[]) => Promise<DeclarationItem[]>;
  classifyProduct: (imageSrc: string, rawText: string) => Promise<{ category: string; brand: string }>;
  analyzeReadability: (regions: BoundingBox[]) => Promise<{ overallScore: number; fontEstimates: Record<string, number> }>;
  evaluateCompliance: (declarations: DeclarationItem[]) => Promise<{ score: number; violations: Violation[] }>;
  runFullInspectionPipeline: (
    imageSrc: string,
    sampleScenarioId?: string,
    onStageUpdate?: (stages: ProcessingStage[]) => void
  ) => Promise<InspectionRecord>;
}

export const processingStagesInitial: ProcessingStage[] = [
  { id: 'p1', label: 'Image Preprocessing & Edge Detection', description: 'Deskewing, contrast normalization, and specular glare mapping', status: 'pending' },
  { id: 'p2', label: 'OCR & Multilingual Text Detection', description: 'Extracting text clusters, bounding polygons, and scripts', status: 'pending' },
  { id: 'p3', label: 'Statutory Declaration Extraction', description: 'Mapping detected tokens to Rule 6 mandatory entities', status: 'pending' },
  { id: 'p4', label: 'Product Classification & Sub-category', description: 'Identifying commodity type to select applicable Schedule II tables', status: 'pending' },
  { id: 'p5', label: 'Compliance Rule Engine Evaluation', description: 'Executing deterministic validation against Legal Metrology Rules v2026.1', status: 'pending' },
  { id: 'p6', label: 'Font Height & Violation Reasoning', description: 'Screening character heights (Rule 7) and compiling explainability evidence', status: 'pending' }
];

export const aiService: AIServicePipeline = {
  extractText: async (imageSrc: string) => {
    await new Promise((resolve) => setTimeout(resolve, 300));
    return {
      rawText: 'LEGAL METROLOGY PACKAGED COMMODITY DECLARATIONS EXTRACTED',
      regions: []
    };
  },

  extractDeclarations: async (_rawText, _regions) => {
    await new Promise((resolve) => setTimeout(resolve, 300));
    return [];
  },

  classifyProduct: async () => {
    await new Promise((resolve) => setTimeout(resolve, 200));
    return { category: 'Packaged Food & Confectionery', brand: 'FreshBite Foods Pvt. Ltd.' };
  },

  analyzeReadability: async () => {
    await new Promise((resolve) => setTimeout(resolve, 200));
    return { overallScore: 92, fontEstimates: {} };
  },

  evaluateCompliance: async (declarations: DeclarationItem[]) => {
    await new Promise((resolve) => setTimeout(resolve, 250));
    const violations: Violation[] = [];
    let score = 90;

    declarations.forEach((dec) => {
      if (dec.status === 'POTENTIAL_VIOLATION') {
        score -= 15;
      } else if (dec.status === 'REVIEW') {
        score -= 5;
      }
    });

    return { score: Math.max(20, Math.min(100, score)), violations };
  },

  runFullInspectionPipeline: async (
    imageSrc: string,
    sampleScenarioId?: string,
    onStageUpdate?: (stages: ProcessingStage[]) => void
  ): Promise<InspectionRecord> => {
    const stages = processingStagesInitial.map((s) => ({ ...s }));

    const updateStage = (index: number, status: 'in_progress' | 'completed' | 'error') => {
      stages[index].status = status;
      if (onStageUpdate) {
        onStageUpdate([...stages]);
      }
    };

    // Stage 1
    updateStage(0, 'in_progress');
    await new Promise((r) => setTimeout(r, 280));
    updateStage(0, 'completed');

    // Stage 2
    updateStage(1, 'in_progress');
    await new Promise((r) => setTimeout(r, 320));
    updateStage(1, 'completed');

    // Stage 3
    updateStage(2, 'in_progress');
    await new Promise((r) => setTimeout(r, 300));
    updateStage(2, 'completed');

    // Stage 4
    updateStage(3, 'in_progress');
    await new Promise((r) => setTimeout(r, 260));
    updateStage(3, 'completed');

    // Stage 5
    updateStage(4, 'in_progress');
    await new Promise((r) => setTimeout(r, 290));
    updateStage(4, 'completed');

    // Stage 6
    updateStage(5, 'in_progress');
    await new Promise((r) => setTimeout(r, 250));
    updateStage(5, 'completed');

    // Return scenario match or custom generated inspection
    if (sampleScenarioId === 'DEMO-PROD-02' || sampleScenarioId === 'defectiveSnacks') {
      return {
        ...mockInspections[1],
        id: `INSP-2026-${Math.floor(1000 + Math.random() * 9000)}`,
        inspectionDate: new Date().toISOString()
      };
    } else if (sampleScenarioId === 'DEMO-PROD-03' || sampleScenarioId === 'shampooReview') {
      return {
        ...mockInspections[2],
        id: `INSP-2026-${Math.floor(1000 + Math.random() * 9000)}`,
        inspectionDate: new Date().toISOString()
      };
    } else if (sampleScenarioId === 'DEMO-PROD-01' || sampleScenarioId === 'compliantBiscuit') {
      return {
        ...mockInspections[0],
        id: `INSP-2026-${Math.floor(1000 + Math.random() * 9000)}`,
        inspectionDate: new Date().toISOString()
      };
    }

    // Custom uploaded image fallback with synthetic realistic analysis
    return {
      id: `INSP-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      inspectionDate: new Date().toISOString(),
      product: {
        id: 'CUSTOM-UPLOAD',
        name: 'Captured Packaged Commodity Sample',
        brand: 'Analyzed Producer',
        category: 'Packaged Retail Commodity',
        claimedNetWeight: 'Noted on Inspection',
        sampleLocation: 'Direct Inspector Field Capture'
      },
      imageUrl: imageSrc,
      inspectorId: 'LMO-MP-412',
      inspectorName: 'Inspector Rajesh Sharma (LM Grade-I)',
      status: 'REQUIRES_REVIEW',
      overallScore: 82,
      scoreBreakdown: {
        mandatoryDeclarations: 86,
        formattingAndTax: 82,
        readabilityAndFont: 76,
        placementAndVisibility: 84,
        overall: 82
      },
      ruleEngineVersion: '2026.1',
      processingTimeMs: 1700,
      declarations: [
        {
          id: 'CUST-01',
          field: 'Generic / Common Name',
          statutoryRule: 'Rule 6(1)(b)',
          detectedValue: 'Packaged Consumer Commodity',
          confidence: 91.2,
          status: 'PASS',
          estimatedFontHeightMm: 2.8,
          minStatutoryHeightMm: 2.0,
          placementZone: 'PDP',
          readabilityScore: 90,
          evidenceSnippet: 'Detected generic commodity declaration on PDP',
          boundingBox: {
            id: 'c-bb-1',
            x: 15,
            y: 20,
            width: 50,
            height: 10,
            label: 'Generic Name (Rule 6(1)(b))',
            status: 'PASS',
            detectedText: 'Packaged Consumer Commodity'
          }
        },
        {
          id: 'CUST-02',
          field: 'Net Quantity',
          statutoryRule: 'Rule 6(1)(c) & Rule 7',
          detectedValue: 'Detected Metric Net Declaration',
          confidence: 86.4,
          status: 'REVIEW',
          estimatedFontHeightMm: 1.9,
          minStatutoryHeightMm: 2.0,
          placementZone: 'PDP',
          readabilityScore: 78,
          evidenceSnippet: 'Net quantity unit detected in standard metric notation',
          notes: 'Estimated font height is near minimum legal boundary. Inspector physical measurement advised.',
          boundingBox: {
            id: 'c-bb-2',
            x: 15,
            y: 35,
            width: 40,
            height: 8,
            label: 'Net Quantity (Review Font Height)',
            status: 'REVIEW',
            detectedText: 'Net Quantity'
          }
        },
        {
          id: 'CUST-03',
          field: 'Maximum Retail Price (MRP)',
          statutoryRule: 'Rule 6(1)(e)',
          detectedValue: 'Declared MRP in INR (₹)',
          confidence: 94.0,
          status: 'PASS',
          estimatedFontHeightMm: 3.2,
          minStatutoryHeightMm: 2.0,
          placementZone: 'PDP',
          readabilityScore: 94,
          evidenceSnippet: 'MRP inclusive of all taxes detected',
          boundingBox: {
            id: 'c-bb-3',
            x: 15,
            y: 48,
            width: 45,
            height: 9,
            label: 'MRP (Rule 6(1)(e))',
            status: 'PASS',
            detectedText: 'Maximum Retail Price (MRP)'
          }
        },
        {
          id: 'CUST-04',
          field: 'Manufacturer Details',
          statutoryRule: 'Rule 6(1)(a)',
          detectedValue: 'Manufacturer Name and Postal Address Detected',
          confidence: 89.2,
          status: 'PASS',
          estimatedFontHeightMm: 2.1,
          minStatutoryHeightMm: 1.5,
          placementZone: 'PDP',
          readabilityScore: 88,
          evidenceSnippet: 'Postal address with PIN code detected',
          boundingBox: {
            id: 'c-bb-4',
            x: 15,
            y: 62,
            width: 55,
            height: 12,
            label: 'Manufacturer Address (Rule 6(1)(a))',
            status: 'PASS',
            detectedText: 'Manufacturer Details'
          }
        },
        {
          id: 'CUST-05',
          field: 'Consumer Care Cell',
          statutoryRule: 'Rule 6(1)(h)',
          detectedValue: 'Consumer Grievance Hotline / Contact Detected',
          confidence: 84.0,
          status: 'REVIEW',
          estimatedFontHeightMm: 1.8,
          minStatutoryHeightMm: 1.5,
          placementZone: 'PDP',
          readabilityScore: 79,
          evidenceSnippet: 'Customer care email / helpline line identified',
          boundingBox: {
            id: 'c-bb-5',
            x: 15,
            y: 78,
            width: 55,
            height: 10,
            label: 'Consumer Care (Rule 6(1)(h))',
            status: 'REVIEW',
            detectedText: 'Customer Care Details'
          }
        }
      ],
      violations: [
        {
          id: 'CUST-V1',
          ruleId: 'LMR-09-FONT',
          ruleName: 'Statutory Numeral & Font Height Requirement',
          statutoryClause: 'Rule 7 & Schedule II',
          severity: 'MEDIUM',
          title: 'Character Height Borderline Verification',
          explanation: 'Estimated character height is near the minimum allowable threshold for the estimated package surface area. Camera angle perspective may cause up to 10% measurement variance.',
          detectedEvidence: 'Character height 1.9 mm estimated via edge gradient profiling.',
          confidence: 82.5,
          recommendedAction: 'Inspector should verify with physical vernier scale or approved optical gauge.',
          category: 'Readability & Font',
          status: 'REQUIRES_PHYSICAL_VERIFICATION',
          boundingBoxId: 'c-bb-2'
        }
      ]
    };
  }
};

