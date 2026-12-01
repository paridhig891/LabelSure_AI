package com.labelsure.config;

import com.labelsure.entity.ComplianceRuleEntity;
import com.labelsure.entity.FoodProductEntity;
import com.labelsure.entity.InspectionEntity;
import com.labelsure.entity.UserEntity;
import com.labelsure.repository.ComplianceRuleRepository;
import com.labelsure.repository.FoodProductRepository;
import com.labelsure.repository.InspectionRepository;
import com.labelsure.repository.UserRepository;
import com.labelsure.util.JsonHelper;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.time.Instant;
import java.util.List;
import java.util.Map;

@Component
@RequiredArgsConstructor
@Slf4j
public class DataInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final ComplianceRuleRepository ruleRepository;
    private final InspectionRepository inspectionRepository;
    private final FoodProductRepository foodProductRepository;
    private final PasswordEncoder passwordEncoder;
    private final JsonHelper jsonHelper;

    @Override
    public void run(String... args) {
        seedUsers();
        seedRules();
        seedInspections();
        seedFoodProducts();
        log.info("LabelSure AI MySQL DataInitializer completed.");
    }

    private void seedUsers() {
        if (userRepository.findByEmailIgnoreCase("rajesh.sharma@metrology.gov.in").isEmpty()
                && userRepository.findByBadgeNumberIgnoreCase("LMO-MP-412").isEmpty()) {
            UserEntity officer = UserEntity.builder()
                    .id("USR-INSP-01")
                    .name("Rajesh Sharma")
                    .badgeNumber("LMO-MP-412")
                    .email("rajesh.sharma@metrology.gov.in")
                    .password(passwordEncoder.encode("GovMetrology@2026"))
                    .department("Legal Metrology Enforcement Directorate")
                    .jurisdiction("Zone IV, Bhopal Division")
                    .role("inspector")
                    .designation("Legal Metrology Officer (Grade-I)")
                    .dietaryPreferencesJson(jsonHelper.toJson(List.of("vegetarian")))
                    .createdAt(Instant.now())
                    .build();
            userRepository.save(officer);
        }

        if (userRepository.findByEmailIgnoreCase("priya.sharma@gmail.com").isEmpty()) {
            UserEntity citizen = UserEntity.builder()
                    .id("USR-CITIZEN-01")
                    .name("Priya Sharma")
                    .badgeNumber("CITIZEN-IN-9821")
                    .email("priya.sharma@gmail.com")
                    .password(passwordEncoder.encode("ConsumerHealth@2026"))
                    .department("Consumer Health & Nutrition Portal")
                    .jurisdiction("National Citizen Portal")
                    .role("user")
                    .designation("Consumer / Citizen User")
                    .dietaryPreferencesJson(jsonHelper.toJson(List.of("vegetarian", "low-sugar")))
                    .createdAt(Instant.now())
                    .build();
            userRepository.save(citizen);
        }
    }

    private void seedRules() {
        if (ruleRepository.count() > 0) return;

        List<ComplianceRuleEntity> rules = List.of(
                ComplianceRuleEntity.builder()
                        .ruleId("LMR-01-MFG").name("Manufacturer / Packer / Importer Name & Address")
                        .statutoryClause("Rule 6(1)(a)").field("Manufacturer Details")
                        .description("Every retail package must bear the name and complete postal address of the manufacturer, or packer/importer.")
                        .applicability("All Pre-Packaged Commodities").severity("HIGH")
                        .effectiveFrom("2011-04-01").source("Legal Metrology (Packaged Commodities) Rules, 2011")
                        .active(true).version("2026.1").penaltyClause("Section 36(1), Legal Metrology Act, 2009").build(),
                ComplianceRuleEntity.builder()
                        .ruleId("LMR-02-NAME").name("Common or Generic Name of Commodity")
                        .statutoryClause("Rule 6(1)(b)").field("Generic / Common Name")
                        .description("The common or generic name of the commodity contained in the package must be clearly declared on the Principal Display Panel.")
                        .applicability("All Pre-Packaged Commodities").severity("HIGH")
                        .effectiveFrom("2011-04-01").source("Legal Metrology (Packaged Commodities) Rules, 2011")
                        .active(true).version("2026.1").penaltyClause("Section 36(1), Legal Metrology Act, 2009").build(),
                ComplianceRuleEntity.builder()
                        .ruleId("LMR-03-NET").name("Net Quantity in Standard Metric Units")
                        .statutoryClause("Rule 6(1)(c)").field("Net Quantity")
                        .description("Net quantity in standard units of weight (kg, g), volume (L, ml), or number must be declared prominently on the PDP.")
                        .applicability("All Pre-Packaged Commodities").severity("HIGH")
                        .effectiveFrom("2011-04-01").source("Legal Metrology (Packaged Commodities) Rules, 2011")
                        .active(true).version("2026.1").penaltyClause("Section 36(1), Legal Metrology Act, 2009").build(),
                ComplianceRuleEntity.builder()
                        .ruleId("LMR-04-DATE").name("Month & Year of Manufacture / Pre-packing / Import")
                        .statutoryClause("Rule 6(1)(d)").field("Mfg / Expiry Date")
                        .description("Month and year in which the commodity is manufactured or pre-packed or imported must be clearly legible.")
                        .applicability("All Pre-Packaged Commodities").severity("HIGH")
                        .effectiveFrom("2011-04-01").source("Legal Metrology (Packaged Commodities) Rules, 2011")
                        .active(true).version("2026.1").penaltyClause("Section 36(1), Legal Metrology Act, 2009").build(),
                ComplianceRuleEntity.builder()
                        .ruleId("LMR-05-MRP").name("Retail Sale Price (MRP inclusive of all taxes)")
                        .statutoryClause("Rule 6(1)(e)").field("Maximum Retail Price (MRP)")
                        .description("Maximum Retail Price in Indian Rupees must be declared in the format 'MRP Rs. / ₹ XX.XX (inclusive of all taxes)'.")
                        .applicability("All Pre-Packaged Commodities").severity("HIGH")
                        .effectiveFrom("2011-04-01").source("Legal Metrology (Packaged Commodities) Rules, 2011")
                        .active(true).version("2026.1").penaltyClause("Section 36(1), Legal Metrology Act, 2009").build(),
                ComplianceRuleEntity.builder()
                        .ruleId("LMR-06-CARE").name("Consumer Care / Grievance Redressal Details")
                        .statutoryClause("Rule 6(1)(h)").field("Consumer Care Cell")
                        .description("Name, address, telephone number, and email address of the person or office to be contacted in case of consumer complaints.")
                        .applicability("All Pre-Packaged Commodities").severity("MEDIUM")
                        .effectiveFrom("2018-01-01").source("Legal Metrology (Packaged Commodities) Amendment Rules")
                        .active(true).version("2026.1").penaltyClause("Rule 32, PCR 2011").build(),
                ComplianceRuleEntity.builder()
                        .ruleId("LMR-07-ORIGIN").name("Country of Origin Declaration")
                        .statutoryClause("Rule 6(1)(i)").field("Country of Origin")
                        .description("Country of origin or manufacture must be declared, especially for imported commodities and e-commerce listings.")
                        .applicability("Imported & E-Commerce Commodities").severity("MEDIUM")
                        .effectiveFrom("2018-01-01").source("Legal Metrology (Packaged Commodities) Amendment Rules")
                        .active(true).version("2026.1").penaltyClause("Rule 32, PCR 2011").build(),
                ComplianceRuleEntity.builder()
                        .ruleId("LMR-09-FONT").name("Statutory Numeral & Font Height Requirement")
                        .statutoryClause("Rule 7 & Schedule II").field("Font Height & Readability")
                        .description("Minimum height of numerals and letters for mandatory declarations based on Principal Display Panel area.")
                        .applicability("All Pre-Packaged Commodities").severity("MEDIUM")
                        .effectiveFrom("2011-04-01").source("Legal Metrology (Packaged Commodities) Rules, 2011")
                        .active(true).version("2026.1").penaltyClause("Rule 32, PCR 2011").build(),
                ComplianceRuleEntity.builder()
                        .ruleId("FSSAI-01-VEG").name("FSSAI Vegetarian / Non-Vegetarian Emblem")
                        .statutoryClause("FSS (Packaging & Labelling) Reg 2.2.2").field("Veg / Non-Veg Symbol")
                        .description("Packaged food must display the green dot inside a square (Veg) or brown triangle inside a square (Non-Veg) on the PDP.")
                        .applicability("Packaged Food Commodities").severity("HIGH")
                        .effectiveFrom("2011-08-05").source("FSSAI Packaging & Labelling Regulations")
                        .active(true).version("2026.1").penaltyClause("Section 52, FSS Act, 2006").build()
        );
        ruleRepository.saveAll(rules);
    }

    private void seedInspections() {
        if (inspectionRepository.count() > 0) return;

        InspectionEntity insp1 = InspectionEntity.builder()
                .id("INSP-2026-0891")
                .inspectionDate("2026-11-28T10:30:00Z")
                .productJson(jsonHelper.toJson(Map.of(
                        "id", "PROD-01",
                        "name", "FreshBite Choco Delight Biscuits",
                        "brand", "FreshBite Foods Pvt. Ltd.",
                        "category", "Packaged Food & Confectionery",
                        "batchNumber", "FB-2026-CH889",
                        "claimedNetWeight", "120 g",
                        "sampleLocation", "Reliance Smart Superstore, Arera Colony, Bhopal, MP"
                )))
                .inspectorId("LMO-MP-412")
                .inspectorName("Rajesh Sharma")
                .status("COMPLIANT")
                .overallScore(96)
                .scoreBreakdownJson(jsonHelper.toJson(Map.of(
                        "mandatoryDeclarations", 98,
                        "formattingAndTax", 96,
                        "readabilityAndFont", 94,
                        "placementAndVisibility", 96,
                        "overall", 96
                )))
                .declarationsJson(jsonHelper.toJson(List.of(
                        Map.of("id", "DEC-1", "field", "Generic / Common Name", "statutoryRule", "Rule 6(1)(b)",
                                "detectedValue", "Choco Delight Biscuits", "confidence", 98.4, "status", "PASS",
                                "estimatedFontHeightMm", 3.2, "minStatutoryHeightMm", 2.0, "placementZone", "PDP", "readabilityScore", 97),
                        Map.of("id", "DEC-2", "field", "Net Quantity", "statutoryRule", "Rule 6(1)(c)",
                                "detectedValue", "120 g", "confidence", 97.1, "status", "PASS",
                                "estimatedFontHeightMm", 2.6, "minStatutoryHeightMm", 2.0, "placementZone", "PDP", "readabilityScore", 95),
                        Map.of("id", "DEC-3", "field", "Maximum Retail Price (MRP)", "statutoryRule", "Rule 6(1)(e)",
                                "detectedValue", "MRP ₹40.00 (incl. of all taxes)", "confidence", 96.8, "status", "PASS",
                                "estimatedFontHeightMm", 2.5, "minStatutoryHeightMm", 2.0, "placementZone", "PDP", "readabilityScore", 94)
                )))
                .violationsJson(jsonHelper.toJson(List.of()))
                .inspectorReviewJson(jsonHelper.toJson(Map.of(
                        "reviewedBy", "LMO-MP-412",
                        "inspectorName", "Rajesh Sharma",
                        "reviewedAt", "2026-11-28T11:00:00Z",
                        "finalStatus", "COMPLIANT_CLEARED",
                        "remarks", "All mandatory Rule 6 & Rule 7 declarations verified compliant.",
                        "digitalSignStamp", "DIGI-SEAL-LMO-MP-412-0891"
                )))
                .ruleEngineVersion("2026.1")
                .processingTimeMs(1240)
                .build();

        InspectionEntity insp2 = InspectionEntity.builder()
                .id("INSP-2026-0892")
                .inspectionDate("2026-11-29T14:15:00Z")
                .productJson(jsonHelper.toJson(Map.of(
                        "id", "PROD-02",
                        "name", "SpiceTreat Masala Bhujia",
                        "brand", "SpiceTreat Snacks India",
                        "category", "Packaged Snacks & Namkeen",
                        "batchNumber", "SP-26-B04",
                        "claimedNetWeight", "200 g",
                        "sampleLocation", "MP Nagar Retail Market, Bhopal, MP"
                )))
                .inspectorId("LMO-MP-412")
                .inspectorName("Rajesh Sharma")
                .status("POTENTIAL_VIOLATIONS")
                .overallScore(62)
                .scoreBreakdownJson(jsonHelper.toJson(Map.of(
                        "mandatoryDeclarations", 65,
                        "formattingAndTax", 55,
                        "readabilityAndFont", 62,
                        "placementAndVisibility", 66,
                        "overall", 62
                )))
                .declarationsJson(jsonHelper.toJson(List.of(
                        Map.of("id", "DEC-21", "field", "Maximum Retail Price (MRP)", "statutoryRule", "Rule 6(1)(e)",
                                "detectedValue", "Rs. 55/- (missing 'inclusive of all taxes')", "confidence", 91.0, "status", "POTENTIAL_VIOLATION",
                                "estimatedFontHeightMm", 1.8, "minStatutoryHeightMm", 2.0, "placementZone", "REAR_PANEL", "readabilityScore", 74),
                        Map.of("id", "DEC-22", "field", "Consumer Care Cell", "statutoryRule", "Rule 6(1)(h)",
                                "detectedValue", "MISSING EMAIL / HELPLINE", "confidence", 88.5, "status", "POTENTIAL_VIOLATION",
                                "estimatedFontHeightMm", 0.0, "minStatutoryHeightMm", 1.5, "placementZone", "REAR_PANEL", "readabilityScore", 40)
                )))
                .violationsJson(jsonHelper.toJson(List.of(
                        Map.ofEntries(
                                Map.entry("id", "VIOL-101"), Map.entry("ruleId", "LMR-05-MRP"),
                                Map.entry("ruleName", "Retail Sale Price (MRP inclusive of all taxes)"),
                                Map.entry("statutoryClause", "Rule 6(1)(e)"), Map.entry("severity", "HIGH"),
                                Map.entry("title", "Missing 'Inclusive of all taxes' & Undersized MRP"),
                                Map.entry("explanation", "MRP lacks mandatory 'inclusive of all taxes' suffix and font height is below 2.0 mm."),
                                Map.entry("detectedEvidence", "Rs. 55/-"), Map.entry("confidence", 91.0),
                                Map.entry("recommendedAction", "Issue show-cause notice under Section 36(1), Legal Metrology Act, 2009."),
                                Map.entry("category", "MRP & Tax"), Map.entry("status", "DETECTED")
                        ),
                        Map.ofEntries(
                                Map.entry("id", "VIOL-102"), Map.entry("ruleId", "LMR-06-CARE"),
                                Map.entry("ruleName", "Consumer Care / Grievance Redressal Details"),
                                Map.entry("statutoryClause", "Rule 6(1)(h)"), Map.entry("severity", "MEDIUM"),
                                Map.entry("title", "Missing Consumer Grievance Contact"),
                                Map.entry("explanation", "No consumer care phone number or email address detected on package."),
                                Map.entry("detectedEvidence", "Not present on rear panel"), Map.entry("confidence", 88.5),
                                Map.entry("recommendedAction", "Direct manufacturer to update packaging with grievance cell details."),
                                Map.entry("category", "Consumer Care"), Map.entry("status", "DETECTED")
                        )
                )))
                .ruleEngineVersion("2026.1")
                .processingTimeMs(1480)
                .build();

        inspectionRepository.saveAll(List.of(insp1, insp2));
    }

    private void seedFoodProducts() {
        if (foodProductRepository.count() > 0) return;

        FoodProductEntity prod1 = FoodProductEntity.builder()
                .id("FP-SEED-01")
                .userId(null)
                .name("FreshBite Choco Delight Biscuits")
                .brand("FreshBite Foods Pvt. Ltd.")
                .category("Biscuits & Confectionery")
                .claimedNetWeight("120 g")
                .vegClassification("veg")
                .nutritionJson(jsonHelper.toJson(Map.ofEntries(
                        Map.entry("servingSize", "30 g (3 biscuits)"),
                        Map.entry("calories", 144),
                        Map.entry("totalFat", 6.2),
                        Map.entry("saturatedFat", 3.4),
                        Map.entry("transFat", 0.0),
                        Map.entry("carbohydrates", 20.1),
                        Map.entry("totalSugar", 11.2),
                        Map.entry("addedSugar", 9.5),
                        Map.entry("protein", 1.8),
                        Map.entry("sodium", 118),
                        Map.entry("fiber", 0.9)
                )))
                .ingredientsJson(jsonHelper.toJson(List.of(
                        Map.of("name", "Refined Wheat Flour (Maida)", "category", "Base Grain",
                                "purpose", "Primary structural base",
                                "plainExplanation", "Processed white flour stripped of bran and germ; digests quickly.",
                                "safetyRating", "moderate",
                                "dietarySuitability", Map.of("vegetarian", true, "vegan", true, "glutenFree", false)),
                        Map.of("name", "Sugar & Invert Sugar Syrup", "category", "Sweetener",
                                "purpose", "Sweetness & browning",
                                "plainExplanation", "Added simple sugars that raise blood glucose rapidly when consumed in excess.",
                                "safetyRating", "caution",
                                "dietarySuitability", Map.of("vegetarian", true, "vegan", true, "glutenFree", true)),
                        Map.of("name", "Refined Palmolein Oil", "category", "Oil / Fat",
                                "purpose", "Crispness & shelf stability",
                                "plainExplanation", "High in saturated palmitic acid (~50%), which can elevate LDL cholesterol.",
                                "safetyRating", "caution",
                                "dietarySuitability", Map.of("vegetarian", true, "vegan", true, "glutenFree", true)),
                        Map.of("name", "Soy Lecithin", "insCode", "INS 322", "category", "Emulsifier",
                                "purpose", "Blends cocoa and fats smoothly",
                                "plainExplanation", "Natural plant-derived phospholipid; generally recognized as safe (GRAS).",
                                "safetyRating", "safe",
                                "dietarySuitability", Map.of("vegetarian", true, "vegan", true, "glutenFree", true))
                )))
                .healthAlertsJson(jsonHelper.toJson(List.of(
                        Map.of("id", "HA-1", "nutrient", "Added Sugar", "level", "HIGH",
                                "value", "11.2g per 30g serving", "threshold", "WHO limit: 25g/day",
                                "alertType", "danger", "message", "Over 37% sugar by weight",
                                "healthImpact", "Frequent intake increases risk of blood sugar spikes and metabolic stress."),
                        Map.of("id", "HA-2", "nutrient", "Saturated Fat", "level", "MODERATE",
                                "value", "3.4g per serving", "threshold", "WHO limit: <20g/day",
                                "alertType", "warning", "message", "Contains Refined Palm Oil",
                                "healthImpact", "High saturated fat intake contributes to elevated LDL cholesterol.")
                )))
                .dietaryFlagsJson(jsonHelper.toJson(Map.of(
                        "vegetarian", true, "vegan", false, "gluten-free", false,
                        "dairy-free", false, "halal", true, "nut-free", true,
                        "low-sugar", false, "low-sodium", true, "keto", false
                )))
                .alternativesJson(jsonHelper.toJson(List.of(
                        Map.of("id", "ALT-1", "name", "Whole Oats & Millet Digestive", "brand", "NutriGrain India",
                                "category", "Biscuits & Confectionery", "calories", 118, "sugar", 2.4, "sodium", 85, "protein", 3.6,
                                "healthyHighlight", "78% less sugar, zero palm oil, high dietary fiber",
                                "dietaryBadges", List.of("Vegetarian", "Low Sugar", "High Fiber")),
                        Map.of("id", "ALT-2", "name", "Roasted Makhana & Almond Crunch", "brand", "Satvik Foods",
                                "category", "Healthy Snacks", "calories", 105, "sugar", 0.5, "sodium", 60, "protein", 4.2,
                                "healthyHighlight", "Gluten-free, naturally low glycemic index",
                                "dietaryBadges", List.of("Vegetarian", "Gluten-Free", "Low Sugar"))
                )))
                .complianceSummaryJson(jsonHelper.toJson(Map.of(
                        "score", 96, "status", "COMPLIANT",
                        "mrp", "₹40.00 (incl. of all taxes)", "batchNo", "FB-2026-CH889",
                        "expiryDate", "Best Before 9 Months from Mfg",
                        "manufacturer", "FreshBite Foods Pvt. Ltd., Govindpura Industrial Area, Bhopal - 462023",
                        "grievanceContact", "care@freshbitefoods.in | 1800-200-4412"
                )))
                .createdAt(Instant.now())
                .build();

        foodProductRepository.save(prod1);
    }
}
