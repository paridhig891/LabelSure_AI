import { ComplianceRule } from '../types';

export const COMPLIANCE_RULES_VERSION = 'v2026.1';
export const REGULATION_TITLE = 'Legal Metrology (Packaged Commodities) Rules, 2011 (as amended 2026)';

export const defaultComplianceRules: ComplianceRule[] = [
  {
    ruleId: 'LMR-01-MFG',
    name: 'Manufacturer / Packer Name & Address Declaration',
    statutoryClause: 'Rule 6(1)(a)',
    description: 'Every package shall bear the name and complete address of the manufacturer, or where manufacturer is not the packer, the name and address of the manufacturer and packer, or importer.',
    field: 'Manufacturer Details',
    applicability: 'All Pre-Packaged Commodities',
    severity: 'HIGH',
    effectiveFrom: '2011-04-01',
    source: 'Legal Metrology (Packaged Commodities) Rules, 2011',
    active: true,
    version: '2026.1',
    penaltyClause: 'Legal Metrology Act 2009 Section 36(1) (Fine up to ₹25,000 for 1st offense, ₹50,000 for 2nd offense)'
  },
  {
    ruleId: 'LMR-02-GENERIC',
    name: 'Generic / Common Name of Commodity',
    statutoryClause: 'Rule 6(1)(b)',
    description: 'Every package shall declare the generic or common name of the commodity contained in the package so as to clearly inform the buyer.',
    field: 'Generic Name',
    applicability: 'All Pre-Packaged Commodities',
    severity: 'MEDIUM',
    effectiveFrom: '2011-04-01',
    source: 'Legal Metrology (Packaged Commodities) Rules, 2011',
    active: true,
    version: '2026.1',
    penaltyClause: 'Legal Metrology Act 2009 Section 36(1)'
  },
  {
    ruleId: 'LMR-03-NETQTY',
    name: 'Net Quantity in Standard Units',
    statutoryClause: 'Rule 6(1)(c) & Rule 7',
    description: 'The net quantity shall be declared in standard metric units of weight or measure (g, kg, ml, l, or number) with statutory minimum font height prescribed in Second Schedule.',
    field: 'Net Quantity',
    applicability: 'All Pre-Packaged Commodities',
    severity: 'HIGH',
    effectiveFrom: '2011-04-01',
    source: 'Legal Metrology (Packaged Commodities) Rules, 2011',
    active: true,
    version: '2026.1',
    penaltyClause: 'Legal Metrology Act 2009 Section 36(1) & Section 39'
  },
  {
    ruleId: 'LMR-04-DATE',
    name: 'Month and Year of Manufacture / Packing',
    statutoryClause: 'Rule 6(1)(d)',
    description: 'Every package shall bear the month and year in which the commodity is manufactured or pre-packed or imported in clear MM/YYYY or Month YYYY format.',
    field: 'Manufacturing / Packing Date',
    applicability: 'All Pre-Packaged Commodities (Excl. exempt items)',
    severity: 'HIGH',
    effectiveFrom: '2011-04-01',
    source: 'Legal Metrology (Packaged Commodities) Rules, 2011',
    active: true,
    version: '2026.1',
    penaltyClause: 'Legal Metrology Act 2009 Section 36(1)'
  },
  {
    ruleId: 'LMR-05-MRP',
    name: 'Maximum Retail Price (MRP) & Tax Inclusivity',
    statutoryClause: 'Rule 6(1)(e)',
    description: 'The retail sale price shall be declared in Indian Rupees as "Maximum or Max. Retail Price" or "MRP" inclusive of all taxes.',
    field: 'Maximum Retail Price (MRP)',
    applicability: 'All Retail Pre-Packaged Commodities',
    severity: 'HIGH',
    effectiveFrom: '2011-04-01',
    source: 'Legal Metrology (Packaged Commodities) Rules, 2011',
    active: true,
    version: '2026.1',
    penaltyClause: 'Legal Metrology Act 2009 Section 36(1) & Section 36(2)'
  },
  {
    ruleId: 'LMR-06-USP',
    name: 'Unit Sale Price (USP) Declaration',
    statutoryClause: 'Rule 6(1)(e) Proviso',
    description: 'Unit Sale Price shall be declared in Rupees per g/kg/ml/l/piece on packages containing more than 100g/100ml or more than 1 number.',
    field: 'Unit Sale Price (USP)',
    applicability: 'Packaged Commodities > 100g/ml or > 1 unit',
    severity: 'MEDIUM',
    effectiveFrom: '2022-12-01',
    source: 'Notification G.S.R. 779(E) (Department of Consumer Affairs)',
    active: true,
    version: '2026.1',
    penaltyClause: 'Legal Metrology Act 2009 Section 36(1)'
  },
  {
    ruleId: 'LMR-07-CARE',
    name: 'Consumer Care Cell & Grievance Contact',
    statutoryClause: 'Rule 6(1)(h)',
    description: 'The name, address, telephone number, and email address of the person or office that can be contacted in case of consumer complaints must be conspicuously declared.',
    field: 'Consumer Care Details',
    applicability: 'All Pre-Packaged Commodities',
    severity: 'HIGH',
    effectiveFrom: '2011-04-01',
    source: 'Legal Metrology (Packaged Commodities) Rules, 2011',
    active: true,
    version: '2026.1',
    penaltyClause: 'Legal Metrology Act 2009 Section 36(1)'
  },
  {
    ruleId: 'LMR-08-ORIGIN',
    name: 'Country of Origin Declaration',
    statutoryClause: 'Rule 6(10)',
    description: 'Every package shall prominently mention the Country of Origin or Manufacture in bold, unambiguous lettering.',
    field: 'Country of Origin',
    applicability: 'All Manufactured & Imported Commodities',
    severity: 'MEDIUM',
    effectiveFrom: '2020-07-01',
    source: 'Advisory under Legal Metrology Rules (Ministry of Consumer Affairs)',
    active: true,
    version: '2026.1',
    penaltyClause: 'Legal Metrology Act 2009 Section 36(1)'
  },
  {
    ruleId: 'LMR-09-FONT',
    name: 'Statutory Numeral & Font Height Requirement',
    statutoryClause: 'Rule 7 & Schedule II',
    description: 'Height of letters and numerals shall comply with Second Schedule: net wt up to 50g >= 1.0mm, 50-100g >= 1.5mm, 100-200g >= 2.0mm, 200-500g >= 4.0mm, >500g >= 6.0mm.',
    field: 'Font & Character Height',
    applicability: 'All Net Quantity & MRP Declarations',
    severity: 'MEDIUM',
    effectiveFrom: '2011-04-01',
    source: 'Second Schedule, Legal Metrology Rules, 2011',
    active: true,
    version: '2026.1',
    penaltyClause: 'Legal Metrology Act 2009 Section 36(1)'
  },
  {
    ruleId: 'LMR-10-PLACEMENT',
    name: 'Placement on Principal Display Panel (PDP)',
    statutoryClause: 'Rule 9',
    description: 'Every declaration which is required to be made on a package shall be legible, prominent, and conspicuous, located on the principal display panel or grouped conspicuously.',
    field: 'Declaration Placement & Conspicuity',
    applicability: 'All Pre-Packaged Commodities',
    severity: 'LOW',
    effectiveFrom: '2011-04-01',
    source: 'Legal Metrology (Packaged Commodities) Rules, 2011',
    active: true,
    version: '2026.1',
    penaltyClause: 'Legal Metrology Act 2009 Section 36(1)'
  }
];

