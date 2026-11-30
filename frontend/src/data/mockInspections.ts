import { InspectionRecord } from '../types';
import { sampleProducts } from './sampleImages';

export const mockInspections: InspectionRecord[] = [
  // Scenario 1: Fully Compliant Biscuit Package
  {
    id: 'INSP-2026-0891',
    inspectionDate: '2026-10-30T10:15:00+05:30',
    product: {
      id: sampleProducts.compliantBiscuit.id,
      name: sampleProducts.compliantBiscuit.name,
      brand: sampleProducts.compliantBiscuit.brand,
      category: sampleProducts.compliantBiscuit.category,
      batchNumber: 'FB-2026-CH889',
      claimedNetWeight: '120 g',
      sampleLocation: sampleProducts.compliantBiscuit.sampleLocation
    },
    imageUrl: sampleProducts.compliantBiscuit.imageSvg,
    inspectorId: 'LMO-MP-412',
    inspectorName: 'Inspector Rajesh Sharma (LM Grade-I)',
    status: 'COMPLIANT',
    overallScore: 94,
    scoreBreakdown: {
      mandatoryDeclarations: 98,
      formattingAndTax: 95,
      readabilityAndFont: 92,
      placementAndVisibility: 91,
      overall: 94
    },
    ruleEngineVersion: '2026.1',
    processingTimeMs: 1420,
    declarations: [
      {
        id: 'DEC-01',
        field: 'Generic / Common Name',
        statutoryRule: 'Rule 6(1)(b)',
        detectedValue: 'CHOCOLATE ENROBED BISCUITS',
        confidence: 98.4,
        status: 'PASS',
        estimatedFontHeightMm: 3.2,
        minStatutoryHeightMm: 2.0,
        placementZone: 'PDP',
        readabilityScore: 97,
        evidenceSnippet: 'GENERIC NAME: CHOCOLATE ENROBED BISCUITS',
        boundingBox: {
          id: 'bb-1',
          x: 10,
          y: 34,
          width: 46,
          height: 5.5,
          label: 'Generic Name (Rule 6(1)(b))',
          status: 'PASS',
          detectedText: 'GENERIC NAME: CHOCOLATE ENROBED BISCUITS'
        }
      },
      {
        id: 'DEC-02',
        field: 'Net Quantity',
        statutoryRule: 'Rule 6(1)(c) & Rule 7',
        detectedValue: '120 g (When Packed)',
        confidence: 99.1,
        status: 'PASS',
        estimatedFontHeightMm: 4.2,
        minStatutoryHeightMm: 2.0,
        placementZone: 'PDP',
        readabilityScore: 99,
        evidenceSnippet: 'NET QUANTITY: 120 g (When Packed)',
        boundingBox: {
          id: 'bb-2',
          x: 10,
          y: 39.5,
          width: 32,
          height: 5.8,
          label: 'Net Quantity: 120 g',
          status: 'PASS',
          detectedText: 'NET QUANTITY: 120 g (When Packed)'
        }
      },
      {
        id: 'DEC-03',
        field: 'Unit Sale Price (USP)',
        statutoryRule: 'Rule 6(1)(e) Proviso',
        detectedValue: '₹ 0.33 / g',
        confidence: 96.8,
        status: 'PASS',
        estimatedFontHeightMm: 2.8,
        minStatutoryHeightMm: 1.5,
        placementZone: 'PDP',
        readabilityScore: 96,
        evidenceSnippet: 'UNIT SALE PRICE: ₹ 0.33 / g',
        boundingBox: {
          id: 'bb-3',
          x: 10,
          y: 44.8,
          width: 35,
          height: 5.2,
          label: 'Unit Sale Price: ₹0.33/g',
          status: 'PASS',
          detectedText: 'UNIT SALE PRICE: ₹ 0.33 / g'
        }
      },
      {
        id: 'DEC-04',
        field: 'Maximum Retail Price (MRP)',
        statutoryRule: 'Rule 6(1)(e)',
        detectedValue: '₹ 40.00 (Inclusive of all taxes)',
        confidence: 98.7,
        status: 'PASS',
        estimatedFontHeightMm: 4.8,
        minStatutoryHeightMm: 2.0,
        placementZone: 'PDP',
        readabilityScore: 98,
        evidenceSnippet: 'MAX. RETAIL PRICE (MRP): ₹ 40.00 (Inclusive of all taxes)',
        boundingBox: {
          id: 'bb-4',
          x: 10,
          y: 50.2,
          width: 44,
          height: 6.8,
          label: 'MRP: ₹40.00 incl. taxes',
          status: 'PASS',
          detectedText: 'MAX. RETAIL PRICE (MRP): ₹ 40.00 (Inclusive of all taxes)'
        }
      },
      {
        id: 'DEC-05',
        field: 'Manufacturing & Expiry Date',
        statutoryRule: 'Rule 6(1)(d)',
        detectedValue: 'MFD: 08/2026 | BEST BEFORE: 6 MONTHS',
        confidence: 95.5,
        status: 'PASS',
        estimatedFontHeightMm: 2.6,
        minStatutoryHeightMm: 1.5,
        placementZone: 'PDP',
        readabilityScore: 94,
        evidenceSnippet: 'MFD. DATE: 08/2026 | BEST BEFORE: 6 MONTHS',
        boundingBox: {
          id: 'bb-5',
          x: 10,
          y: 58,
          width: 45,
          height: 6.8,
          label: 'Mfg: 08/2026 | Best Before 6 Mos',
          status: 'PASS',
          detectedText: 'MFD. DATE: 08/2026 | BEST BEFORE: 6 MONTHS'
        }
      },
      {
        id: 'DEC-06',
        field: 'Manufacturer Name & Address',
        statutoryRule: 'Rule 6(1)(a)',
        detectedValue: 'FreshBite Foods Private Limited, Plot No. 14, Phase-II, Mandideep, Bhopal MP - 462046',
        confidence: 97.2,
        status: 'PASS',
        estimatedFontHeightMm: 2.2,
        minStatutoryHeightMm: 1.5,
        placementZone: 'PDP',
        readabilityScore: 95,
        evidenceSnippet: 'MANUFACTURED & PACKED BY: FreshBite Foods Private Limited, Plot No. 14, Phase-II, Mandideep...',
        boundingBox: {
          id: 'bb-6',
          x: 10,
          y: 65.5,
          width: 46,
          height: 12,
          label: 'Manufacturer Address (Rule 6(1)(a))',
          status: 'PASS',
          detectedText: 'FreshBite Foods Pvt. Ltd., Mandideep, Bhopal - 462046'
        }
      },
      {
        id: 'DEC-07',
        field: 'Country of Origin',
        statutoryRule: 'Rule 6(10)',
        detectedValue: 'INDIA',
        confidence: 99.0,
        status: 'PASS',
        estimatedFontHeightMm: 2.8,
        minStatutoryHeightMm: 1.5,
        placementZone: 'PDP',
        readabilityScore: 99,
        evidenceSnippet: 'COUNTRY OF ORIGIN: INDIA',
        boundingBox: {
          id: 'bb-7',
          x: 10,
          y: 78.5,
          width: 32,
          height: 4.5,
          label: 'Country of Origin: INDIA',
          status: 'PASS',
          detectedText: 'COUNTRY OF ORIGIN: INDIA'
        }
      },
      {
        id: 'DEC-08',
        field: 'Consumer Care Cell',
        statutoryRule: 'Rule 6(1)(h)',
        detectedValue: 'Toll Free: 1800-233-4567 | care@freshbitefoods.in',
        confidence: 96.4,
        status: 'PASS',
        estimatedFontHeightMm: 2.1,
        minStatutoryHeightMm: 1.5,
        placementZone: 'PDP',
        readabilityScore: 96,
        evidenceSnippet: 'CONSUMER CARE EXECUTIVE: Toll Free: 1800-233-4567 | Email: care@freshbitefoods.in',
        boundingBox: {
          id: 'bb-8',
          x: 10,
          y: 83.5,
          width: 46,
          height: 8.5,
          label: 'Consumer Care Details (Rule 6(1)(h))',
          status: 'PASS',
          detectedText: 'Toll Free: 1800-233-4567 | care@freshbitefoods.in'
        }
      }
    ],
    violations: [],
    inspectorReview: {
      reviewedBy: 'LMO-MP-412',
      inspectorName: 'Inspector Rajesh Sharma',
      reviewedAt: '2026-10-30T10:20:00+05:30',
      finalStatus: 'COMPLIANT_CLEARED',
      remarks: 'Product complies with all statutory requirements under Legal Metrology (Packaged Commodities) Rules, 2011. Verified in retail screening.',
      digitalSignStamp: 'CERT-LM-MP-2026-9812-VERIFIED'
    }
  },

  // Scenario 2: Package with Missing Declarations & Deficiencies
  {
    id: 'INSP-2026-0892',
    inspectionDate: '2026-10-30T11:45:00+05:30',
    product: {
      id: sampleProducts.defectiveSnacks.id,
      name: sampleProducts.defectiveSnacks.name,
      brand: sampleProducts.defectiveSnacks.brand,
      category: sampleProducts.defectiveSnacks.category,
      batchNumber: 'SP-26-B04',
      claimedNetWeight: '200 g',
      sampleLocation: sampleProducts.defectiveSnacks.sampleLocation
    },
    imageUrl: sampleProducts.defectiveSnacks.imageSvg,
    inspectorId: 'LMO-MP-412',
    inspectorName: 'Inspector Rajesh Sharma (LM Grade-I)',
    status: 'POTENTIAL_VIOLATIONS',
    overallScore: 68,
    scoreBreakdown: {
      mandatoryDeclarations: 55,
      formattingAndTax: 72,
      readabilityAndFont: 64,
      placementAndVisibility: 81,
      overall: 68
    },
    ruleEngineVersion: '2026.1',
    processingTimeMs: 1610,
    declarations: [
      {
        id: 'DEC-201',
        field: 'Generic / Common Name',
        statutoryRule: 'Rule 6(1)(b)',
        detectedValue: 'ALOO BHUJIA NAMKEEN',
        confidence: 96.0,
        status: 'PASS',
        estimatedFontHeightMm: 3.0,
        minStatutoryHeightMm: 2.0,
        placementZone: 'PDP',
        readabilityScore: 94,
        evidenceSnippet: 'COMMODITY: ALOO BHUJIA NAMKEEN',
        boundingBox: {
          id: 'bb-21',
          x: 12,
          y: 26,
          width: 44,
          height: 6,
          label: 'Generic Name (Rule 6(1)(b))',
          status: 'PASS',
          detectedText: 'COMMODITY: ALOO BHUJIA NAMKEEN'
        }
      },
      {
        id: 'DEC-202',
        field: 'Net Quantity',
        statutoryRule: 'Rule 6(1)(c) & Rule 7',
        detectedValue: '200g (Approx)',
        confidence: 88.5,
        status: 'POTENTIAL_VIOLATION',
        estimatedFontHeightMm: 1.4,
        minStatutoryHeightMm: 4.0, // For 200g, Rule 7 mandates min 4.0mm
        placementZone: 'PDP',
        readabilityScore: 78,
        evidenceSnippet: 'Net Wt: 200g (Approx)',
        notes: 'Numeral font height 1.4mm is strictly below statutory minimum 4.0mm prescribed in Second Schedule.',
        boundingBox: {
          id: 'bb-22',
          x: 12,
          y: 33,
          width: 38,
          height: 5.5,
          label: 'Net Quantity: Font 1.4mm (Min 4.0mm Req)',
          status: 'POTENTIAL_VIOLATION',
          detectedText: 'Net Wt: 200g (Approx)'
        }
      },
      {
        id: 'DEC-203',
        field: 'Maximum Retail Price (MRP)',
        statutoryRule: 'Rule 6(1)(e)',
        detectedValue: 'Rs 55/- (Taxes clarification missing)',
        confidence: 92.1,
        status: 'POTENTIAL_VIOLATION',
        estimatedFontHeightMm: 3.5,
        minStatutoryHeightMm: 2.0,
        placementZone: 'PDP',
        readabilityScore: 88,
        evidenceSnippet: 'MRP : Rs 55/-',
        notes: 'Missing mandatory phrase "Inclusive of all taxes" or "(incl. of all taxes)".',
        boundingBox: {
          id: 'bb-23',
          x: 12,
          y: 39.5,
          width: 32,
          height: 6,
          label: 'MRP: Rs 55/- (Missing Tax Notice)',
          status: 'POTENTIAL_VIOLATION',
          detectedText: 'MRP : Rs 55/-'
        }
      },
      {
        id: 'DEC-204',
        field: 'Manufacturing & Packing Date',
        statutoryRule: 'Rule 6(1)(d)',
        detectedValue: '26 B-04',
        confidence: 81.3,
        status: 'POTENTIAL_VIOLATION',
        estimatedFontHeightMm: 2.2,
        minStatutoryHeightMm: 1.5,
        placementZone: 'PDP',
        readabilityScore: 75,
        evidenceSnippet: 'MFD : 26 B-04',
        notes: 'Ambiguous packaging date. Month is missing; year is non-compliant with standard MM/YYYY format.',
        boundingBox: {
          id: 'bb-24',
          x: 12,
          y: 47,
          width: 35,
          height: 7,
          label: 'Date Code: "26 B-04" Ambiguous',
          status: 'POTENTIAL_VIOLATION',
          detectedText: 'MFD : 26 B-04'
        }
      },
      {
        id: 'DEC-205',
        field: 'Manufacturer Details',
        statutoryRule: 'Rule 6(1)(a)',
        detectedValue: 'SpiceTreat Snacks LLP, Sector C, Govindpura Industrial Area, Bhopal, MP',
        confidence: 94.0,
        status: 'PASS',
        estimatedFontHeightMm: 2.0,
        minStatutoryHeightMm: 1.5,
        placementZone: 'PDP',
        readabilityScore: 92,
        evidenceSnippet: 'Mfd By: SpiceTreat Snacks LLP, Sector C, Govindpura Industrial Area, Bhopal, MP',
        boundingBox: {
          id: 'bb-25',
          x: 12,
          y: 57,
          width: 44,
          height: 10,
          label: 'Manufacturer (Rule 6(1)(a))',
          status: 'PASS',
          detectedText: 'SpiceTreat Snacks LLP, Govindpura, Bhopal'
        }
      },
      {
        id: 'DEC-206',
        field: 'Consumer Care Cell',
        statutoryRule: 'Rule 6(1)(h)',
        detectedValue: 'NOT DETECTED (Missing)',
        confidence: 93.8,
        status: 'POTENTIAL_VIOLATION',
        placementZone: 'PDP',
        readabilityScore: 0,
        evidenceSnippet: 'OCR scanned region 0-100% of package. No consumer grievance email, phone, or nodal address detected.',
        notes: 'Statutory consumer care details are completely absent on all analyzed panels.',
        boundingBox: {
          id: 'bb-26',
          x: 12,
          y: 70,
          width: 44,
          height: 15,
          label: 'MISSING: Consumer Care Details (Rule 6(1)(h))',
          status: 'POTENTIAL_VIOLATION',
          detectedText: '[MISSING MANDATORY FIELD: Rule 6(1)(h)]'
        }
      }
    ],
    violations: [
      {
        id: 'VIOL-01',
        ruleId: 'LMR-07-CARE',
        ruleName: 'Consumer Care Cell & Grievance Contact',
        statutoryClause: 'Rule 6(1)(h)',
        severity: 'HIGH',
        title: 'Missing Mandatory Consumer Care Declaration',
        explanation: 'Under Rule 6(1)(h) of Legal Metrology (Packaged Commodities) Rules, 2011, every package must prominently display the name, address, telephone number, and email of the consumer grievance redressal contact. The automated OCR and vision models identified zero occurrences on the package.',
        detectedEvidence: 'No contact information, email, or telephone hotline detected across all detected text clusters.',
        confidence: 93.8,
        recommendedAction: 'Issue statutory Show Cause Notice to manufacturer under Section 36(1) of Legal Metrology Act, 2009.',
        category: 'Missing Declaration',
        status: 'DETECTED',
        boundingBoxId: 'bb-26'
      },
      {
        id: 'VIOL-02',
        ruleId: 'LMR-09-FONT',
        ruleName: 'Statutory Numeral & Font Height Requirement',
        statutoryClause: 'Rule 7 & Schedule II',
        severity: 'MEDIUM',
        title: 'Undersized Net Quantity Font Height (1.4 mm)',
        explanation: 'Under Second Schedule of Legal Metrology Rules, 2011, pre-packaged commodities with declared net weight between 200 g and 500 g require a minimum numeral height of 4.0 mm. The detected character height is estimated at ~1.4 mm, significantly below the statutory minimum.',
        detectedEvidence: 'Estimated numeral height for "200g" is 1.4 mm (Tolerance +/- 0.2mm). Statutory threshold is 4.0 mm.',
        confidence: 89.2,
        recommendedAction: 'Verify physical packaging using precision optical micrometer before drafting formal compounding notice.',
        category: 'Readability & Font',
        status: 'DETECTED',
        boundingBoxId: 'bb-22'
      },
      {
        id: 'VIOL-03',
        ruleId: 'LMR-04-DATE',
        ruleName: 'Month and Year of Manufacture / Packing',
        statutoryClause: 'Rule 6(1)(d)',
        severity: 'MEDIUM',
        title: 'Ambiguous & Incomplete Date Declaration ("26 B-04")',
        explanation: 'Date code "26 B-04" violates Rule 6(1)(d), which stipulates that the month and year of manufacture or pre-packing must be stated in clear MM/YYYY or words (e.g., 04/2026 or April 2026). Ambiguous batch-encoded dates are non-compliant.',
        detectedEvidence: 'Detected text: "MFD : 26 B-04" lacks explicit calendar month.',
        confidence: 81.3,
        recommendedAction: 'Seek clarification from packer and require compliance rectifications in subsequent retail batches.',
        category: 'Date & Shelf Life',
        status: 'DETECTED',
        boundingBoxId: 'bb-24'
      }
    ]
  },

  // Scenario 3: Package Requiring Manual Review
  {
    id: 'INSP-2026-0893',
    inspectionDate: '2026-10-30T14:10:00+05:30',
    product: {
      id: sampleProducts.shampooReview.id,
      name: sampleProducts.shampooReview.name,
      brand: sampleProducts.shampooReview.brand,
      category: sampleProducts.shampooReview.category,
      batchNumber: 'NN-SH-802',
      claimedNetWeight: '180 ml',
      sampleLocation: sampleProducts.shampooReview.sampleLocation
    },
    imageUrl: sampleProducts.shampooReview.imageSvg,
    inspectorId: 'LMO-MP-412',
    inspectorName: 'Inspector Rajesh Sharma (LM Grade-I)',
    status: 'REQUIRES_REVIEW',
    overallScore: 81,
    scoreBreakdown: {
      mandatoryDeclarations: 88,
      formattingAndTax: 86,
      readabilityAndFont: 74,
      placementAndVisibility: 76,
      overall: 81
    },
    ruleEngineVersion: '2026.1',
    processingTimeMs: 1890,
    declarations: [
      {
        id: 'DEC-301',
        field: 'Generic Name',
        statutoryRule: 'Rule 6(1)(b)',
        detectedValue: 'AYURVEDIC INTENSE SHINE SHAMPOO',
        confidence: 95.2,
        status: 'PASS',
        estimatedFontHeightMm: 2.8,
        minStatutoryHeightMm: 2.0,
        placementZone: 'PDP',
        readabilityScore: 92,
        evidenceSnippet: 'AYURVEDIC INTENSE SHINE SHAMPOO',
        boundingBox: {
          id: 'bb-31',
          x: 35,
          y: 20,
          width: 32,
          height: 6,
          label: 'Generic Name (Rule 6(1)(b))',
          status: 'PASS',
          detectedText: 'AYURVEDIC INTENSE SHINE SHAMPOO'
        }
      },
      {
        id: 'DEC-302',
        field: 'Net Quantity',
        statutoryRule: 'Rule 6(1)(c)',
        detectedValue: '180 ml',
        confidence: 88.0,
        status: 'PASS',
        estimatedFontHeightMm: 3.4,
        minStatutoryHeightMm: 2.0,
        placementZone: 'PDP',
        readabilityScore: 85,
        evidenceSnippet: 'NET CONTENT: 180 ml',
        boundingBox: {
          id: 'bb-32',
          x: 35,
          y: 30,
          width: 30,
          height: 6,
          label: 'Net Content: 180 ml',
          status: 'PASS',
          detectedText: 'NET CONTENT: 180 ml'
        }
      },
      {
        id: 'DEC-303',
        field: 'Maximum Retail Price (MRP)',
        statutoryRule: 'Rule 6(1)(e)',
        detectedValue: '₹ 175/- (incl. of all taxes)',
        confidence: 76.4,
        status: 'REVIEW',
        estimatedFontHeightMm: 2.2,
        minStatutoryHeightMm: 2.0,
        placementZone: 'PDP',
        readabilityScore: 72,
        evidenceSnippet: 'MRP: ₹ 175/- (incl. of all taxes)',
        notes: 'Curvature specular reflection partially washes out tax line contrast. Manual visual confirmation needed.',
        boundingBox: {
          id: 'bb-33',
          x: 35,
          y: 37,
          width: 30,
          height: 6,
          label: 'MRP: ₹175 (Glare Detected)',
          status: 'REVIEW',
          detectedText: 'MRP: ₹ 175/- (incl. of all taxes)'
        }
      },
      {
        id: 'DEC-304',
        field: 'Date of Manufacture & Expiry',
        statutoryRule: 'Rule 6(1)(d)',
        detectedValue: 'MFG: 05/2026 | EXP: 04/2028',
        confidence: 84.1,
        status: 'PASS',
        estimatedFontHeightMm: 2.2,
        minStatutoryHeightMm: 1.5,
        placementZone: 'PDP',
        readabilityScore: 82,
        evidenceSnippet: 'MFG: 05/2026 EXP: 04/2028',
        boundingBox: {
          id: 'bb-34',
          x: 35,
          y: 43,
          width: 30,
          height: 5.5,
          label: 'Mfg & Exp Dates',
          status: 'PASS',
          detectedText: 'MFG: 05/2026 EXP: 04/2028'
        }
      },
      {
        id: 'DEC-305',
        field: 'Manufacturer Details',
        statutoryRule: 'Rule 6(1)(a)',
        detectedValue: 'NatureNest Consumer Products Ltd., Pithampur, Dhar, MP',
        confidence: 71.8,
        status: 'REVIEW',
        estimatedFontHeightMm: 1.8,
        minStatutoryHeightMm: 1.5,
        placementZone: 'SIDE_PANEL',
        readabilityScore: 68,
        evidenceSnippet: 'Mfd by NatureNest Consumer Products Ltd., Plot 8B, Sector 3, Pithampur...',
        notes: 'Address text wraps along bottle radius seam, resulting in partial distortion during automated OCR scan.',
        boundingBox: {
          id: 'bb-35',
          x: 35,
          y: 50,
          width: 32,
          height: 8,
          label: 'Manufacturer (Low OCR Confidence: 71.8%)',
          status: 'REVIEW',
          detectedText: 'NatureNest Consumer Products Ltd., Pithampur'
        }
      },
      {
        id: 'DEC-306',
        field: 'Consumer Care Cell',
        statutoryRule: 'Rule 6(1)(h)',
        detectedValue: 'feedback@naturenest.co.in | 0755-4098122',
        confidence: 79.5,
        status: 'REVIEW',
        estimatedFontHeightMm: 1.9,
        minStatutoryHeightMm: 1.5,
        placementZone: 'SIDE_PANEL',
        readabilityScore: 74,
        evidenceSnippet: 'Consumer Care: feedback@naturenest.co.in Ph: 0755-4098122',
        boundingBox: {
          id: 'bb-36',
          x: 35,
          y: 59,
          width: 32,
          height: 8,
          label: 'Consumer Care (Side Seam Placement)',
          status: 'REVIEW',
          detectedText: 'feedback@naturenest.co.in | 0755-4098122'
        }
      }
    ],
    violations: [
      {
        id: 'VIOL-301',
        ruleId: 'LMR-10-PLACEMENT',
        ruleName: 'Placement on Principal Display Panel (PDP)',
        statutoryClause: 'Rule 9',
        severity: 'LOW',
        title: 'Curved Seam Placement Reduces Immediate Visibility',
        explanation: 'Mandatory declarations for manufacturer and grievance redressal wrap into the side boundary of the cylindrical container. Rule 9 requires declarations to be conspicuous and readily accessible to consumers.',
        detectedEvidence: 'Bounding region bb-35 and bb-36 located at boundary arc > 45° from center axis.',
        confidence: 78.5,
        recommendedAction: 'Physical inspection recommended to verify whether lettering is readable under standard retail lighting without rotating the container.',
        category: 'Placement',
        status: 'REQUIRES_PHYSICAL_VERIFICATION',
        boundingBoxId: 'bb-35'
      },
      {
        id: 'VIOL-302',
        ruleId: 'LMR-09-FONT',
        ruleName: 'Statutory Numeral & Font Height Requirement',
        statutoryClause: 'Rule 7 & Schedule II',
        severity: 'MEDIUM',
        title: 'Specular Glare & Low OCR Readability (Score: 74%)',
        explanation: 'Bottle glossy coating produced severe optical reflection across the retail price and manufacturer address declaration lines, dropping model confidence below the 80% automated validation threshold.',
        detectedEvidence: 'Glare coefficient 0.45 across center vertical band.',
        confidence: 74.0,
        recommendedAction: 'Inspector to capture secondary image with polarized angle or manually verify font size with physical gauge.',
        category: 'Readability & Font',
        status: 'REQUIRES_PHYSICAL_VERIFICATION',
        boundingBoxId: 'bb-33'
      }
    ]
  },

  // Additional realistic inspections for history & analytics
  {
    id: 'INSP-2026-0889',
    inspectionDate: '2026-10-29T16:20:00+05:30',
    product: {
      id: 'PROD-HIST-01',
      name: 'Shree Gold Refined Sunflower Oil (1 Litre)',
      brand: 'Madhya Bharat Agro Oils',
      category: 'Edible Oils & Vanaspati',
      batchNumber: 'SGO-26-109',
      claimedNetWeight: '1 L (910 g)',
      sampleLocation: 'D-Mart, Kolar Road, Bhopal, MP'
    },
    imageUrl: sampleProducts.compliantBiscuit.imageSvg,
    inspectorId: 'LMO-MP-412',
    inspectorName: 'Inspector Rajesh Sharma (LM Grade-I)',
    status: 'COMPLIANT',
    overallScore: 96,
    scoreBreakdown: {
      mandatoryDeclarations: 99,
      formattingAndTax: 96,
      readabilityAndFont: 94,
      placementAndVisibility: 95,
      overall: 96
    },
    ruleEngineVersion: '2026.1',
    processingTimeMs: 1350,
    declarations: [],
    violations: []
  },
  {
    id: 'INSP-2026-0885',
    inspectionDate: '2026-10-28T14:40:00+05:30',
    product: {
      id: 'PROD-HIST-02',
      name: 'EverFresh Premium Dairy Milk Ghee (500 ml)',
      brand: 'EverFresh Agro Diary Pvt. Ltd.',
      category: 'Dairy Products',
      batchNumber: 'EFG-8902',
      claimedNetWeight: '500 ml',
      sampleLocation: 'Chhappan Dukan Market, Indore, MP'
    },
    imageUrl: sampleProducts.compliantBiscuit.imageSvg,
    inspectorId: 'LMO-MP-304',
    inspectorName: 'Inspector Anita Verma (LM Grade-I)',
    status: 'POTENTIAL_VIOLATIONS',
    overallScore: 62,
    scoreBreakdown: {
      mandatoryDeclarations: 60,
      formattingAndTax: 70,
      readabilityAndFont: 58,
      placementAndVisibility: 64,
      overall: 62
    },
    ruleEngineVersion: '2026.1',
    processingTimeMs: 1540,
    declarations: [],
    violations: [
      {
        id: 'VIOL-HIST-01',
        ruleId: 'LMR-05-MRP',
        ruleName: 'MRP Declaration & Tax Inclusivity',
        statutoryClause: 'Rule 6(1)(e)',
        severity: 'HIGH',
        title: 'MRP Overwriting / Dual MRP Sticker Detected',
        explanation: 'Secondary price sticker placed over original pre-printed price without authorized declaration sticker format under Legal Metrology Rules.',
        detectedEvidence: 'Dual MRP detected: Base ₹320, Overlay ₹345.',
        confidence: 96.5,
        recommendedAction: 'Seizure of batch samples under Section 15 of Legal Metrology Act, 2009.',
        category: 'MRP & Tax',
        status: 'CONFIRMED'
      }
    ]
  },
  {
    id: 'INSP-2026-0881',
    inspectionDate: '2026-10-27T11:15:00+05:30',
    product: {
      id: 'PROD-HIST-03',
      name: 'Kisan Jyoti Besan (1 kg)',
      brand: 'Kisan Agro Milling',
      category: 'Flour & Grains',
      batchNumber: 'KJ-004',
      claimedNetWeight: '1 kg',
      sampleLocation: 'Anaj Mandi, Ujjain, MP'
    },
    imageUrl: sampleProducts.compliantBiscuit.imageSvg,
    inspectorId: 'LMO-MP-304',
    inspectorName: 'Inspector Anita Verma (LM Grade-I)',
    status: 'REQUIRES_REVIEW',
    overallScore: 84,
    scoreBreakdown: {
      mandatoryDeclarations: 90,
      formattingAndTax: 88,
      readabilityAndFont: 78,
      placementAndVisibility: 82,
      overall: 84
    },
    ruleEngineVersion: '2026.1',
    processingTimeMs: 1420,
    declarations: [],
    violations: []
  }
];
