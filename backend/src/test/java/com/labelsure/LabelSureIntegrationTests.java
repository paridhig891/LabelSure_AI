package com.labelsure;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.labelsure.security.JwtService;
import com.labelsure.service.GeminiService;
import org.junit.jupiter.api.MethodOrderer;
import org.junit.jupiter.api.Order;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.TestMethodOrder;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.context.TestPropertySource;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;

import java.util.List;
import java.util.Map;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
@TestPropertySource(properties = {
        "spring.datasource.url=jdbc:h2:mem:labelsure_test;MODE=MySQL;DB_CLOSE_DELAY=-1",
        "spring.datasource.driver-class-name=org.h2.Driver",
        "spring.datasource.username=sa",
        "spring.datasource.password=",
        "spring.jpa.hibernate.ddl-auto=create-drop",
        "spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.H2Dialect"
})
@TestMethodOrder(MethodOrderer.OrderAnnotation.class)
class LabelSureIntegrationTests {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Autowired
    private JwtService jwtService;

    @MockitoBean
    private GeminiService geminiService;

    private String loginAndGetToken(String identifier, String password) throws Exception {
        String body = objectMapper.writeValueAsString(Map.of(
                "identifier", identifier,
                "password", password
        ));
        MvcResult result = mockMvc.perform(post("/api/v1/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(body))
                .andExpect(status().isOk())
                .andReturn();
        JsonNode root = objectMapper.readTree(result.getResponse().getContentAsString());
        return root.path("data").path("token").asText();
    }

    @Test
    @Order(1)
    void tc01_healthCheckReturnsUpAndDatabaseConnected() throws Exception {
        mockMvc.perform(get("/api/v1/health"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.success").value(true))
                .andExpect(jsonPath("$.data.status").value("UP"))
                .andExpect(jsonPath("$.data.database").value("CONNECTED"));
    }

    @Test
    @Order(2)
    void tc02_officerAndCitizenLoginWithInvalidPasswordRejected() throws Exception {
        String officerBody = objectMapper.writeValueAsString(Map.of(
                "identifier", "LMO-MP-412",
                "password", "GovMetrology@2026"
        ));
        mockMvc.perform(post("/api/v1/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(officerBody))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.user.role").value("inspector"))
                .andExpect(jsonPath("$.data.token").isNotEmpty());

        String invalidBody = objectMapper.writeValueAsString(Map.of(
                "identifier", "LMO-MP-412",
                "password", "WrongPassword123"
        ));
        mockMvc.perform(post("/api/v1/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(invalidBody))
                .andExpect(status().isUnauthorized())
                .andExpect(jsonPath("$.success").value(false));
    }

    @Test
    @Order(3)
    void tc03_citizenRegistrationAndDuplicateEmailRejection() throws Exception {
        String regBody = objectMapper.writeValueAsString(Map.of(
                "name", "Aarav Mehta",
                "email", "aarav.mehta@example.com",
                "password", "SecurePass@123",
                "role", "user",
                "dietaryPreferences", List.of("vegetarian", "low-sugar")
        ));

        mockMvc.perform(post("/api/v1/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(regBody))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.data.user.role").value("user"))
                .andExpect(jsonPath("$.data.user.email").value("aarav.mehta@example.com"));

        mockMvc.perform(post("/api/v1/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(regBody))
                .andExpect(status().isConflict());
    }

    @Test
    @Order(4)
    void tc04_jwtTokenGenerationValidationAndTamperDetection() {
        String token = jwtService.generateToken("USR-TEST-01", "test@labelsure.in", "inspector");
        assertThat(jwtService.isTokenValid(token)).isTrue();
        assertThat(jwtService.extractUserId(token)).isEqualTo("USR-TEST-01");
        assertThat(jwtService.extractRole(token)).isEqualTo("inspector");

        String tampered = token.substring(0, token.length() - 4) + "abcd";
        assertThat(jwtService.isTokenValid(tampered)).isFalse();
    }

    @Test
    @Order(5)
    void tc05_roleBasedAccessControlOnComplianceRuleCreation() throws Exception {
        String citizenToken = loginAndGetToken("priya.sharma@gmail.com", "ConsumerHealth@2026");
        String officerToken = loginAndGetToken("LMO-MP-412", "GovMetrology@2026");

        String newRuleJson = objectMapper.writeValueAsString(Map.of(
                "ruleId", "LMR-99-TEST",
                "name", "Unit Quantity Comparison Declaration",
                "statutoryClause", "Rule 6(1)(k)",
                "field", "Unit Sale Price",
                "severity", "MEDIUM",
                "active", true,
                "version", "2026.1"
        ));

        // Citizen must receive 403 Forbidden
        mockMvc.perform(post("/api/v1/rules")
                        .header("Authorization", "Bearer " + citizenToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(newRuleJson))
                .andExpect(status().isForbidden());

        // Officer must succeed
        mockMvc.perform(post("/api/v1/rules")
                        .header("Authorization", "Bearer " + officerToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(newRuleJson))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.ruleId").value("LMR-99-TEST"));
    }

    @Test
    @Order(6)
    void tc06_officerPackageInspectionExtractionAndPersistence() throws Exception {
        String officerToken = loginAndGetToken("LMO-MP-412", "GovMetrology@2026");

        when(geminiService.analyzePackageForOfficer(
                anyString(), any(), any(), anyString(), anyString(), anyString(), anyString(), anyList()
        )).thenReturn(Map.of(
                "status", "COMPLIANT",
                "scoreBreakdown", Map.of(
                        "mandatoryDeclarations", 95,
                        "formattingAndTax", 92,
                        "readabilityAndFont", 90,
                        "placementAndVisibility", 94,
                        "overall", 93
                ),
                "declarations", List.of(Map.of(
                        "id", "DEC-T1",
                        "field", "Maximum Retail Price (MRP)",
                        "statutoryRule", "Rule 6(1)(e)",
                        "detectedValue", "MRP Rs. 20 (incl. of all taxes)",
                        "confidence", 96.0,
                        "status", "PASS"
                )),
                "violations", List.of()
        ));

        String payload = objectMapper.writeValueAsString(Map.of(
                "productName", "NutriCrunch Oats Cookies",
                "brand", "NutriBake",
                "category", "Packaged Food",
                "batchNumber", "NB-2026-01",
                "claimedNetWeight", "150 g",
                "sampleLocation", "Indore Retail Depot, MP",
                "images", Map.of("pdpImage", "data:image/png;base64,iVBORw0KGgo=")
        ));

        mockMvc.perform(post("/api/v1/inspections")
                        .header("Authorization", "Bearer " + officerToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(payload))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.data.status").value("COMPLIANT"))
                .andExpect(jsonPath("$.data.overallScore").value(93));
    }

    @Test
    @Order(7)
    void tc07_officerManualReviewDeterminationUpdatesInspectionStatus() throws Exception {
        String officerToken = loginAndGetToken("LMO-MP-412", "GovMetrology@2026");

        String reviewJson = objectMapper.writeValueAsString(Map.of(
                "reviewedBy", "LMO-MP-412",
                "inspectorName", "Rajesh Sharma",
                "reviewedAt", "2026-12-01T10:00:00Z",
                "finalStatus", "COMPLIANT_CLEARED",
                "remarks", "Physical inspection verified compliant.",
                "digitalSignStamp", "DIGI-SEAL-TEST-0892"
        ));

        mockMvc.perform(post("/api/v1/inspections/INSP-2026-0892/review")
                        .header("Authorization", "Bearer " + officerToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(reviewJson))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.status").value("COMPLIANT"))
                .andExpect(jsonPath("$.data.inspectorReview.digitalSignStamp").value("DIGI-SEAL-TEST-0892"));
    }

    @Test
    @Order(8)
    void tc08_citizenProductScanAndDownloadablePdfReportGeneration() throws Exception {
        String citizenToken = loginAndGetToken("priya.sharma@gmail.com", "ConsumerHealth@2026");

        when(geminiService.analyzeFoodLabelForConsumer(anyString(), anyList())).thenReturn(Map.ofEntries(
                Map.entry("name", "HealthyHarvest Rolled Oats"),
                Map.entry("brand", "HealthyHarvest"),
                Map.entry("category", "Breakfast Cereals"),
                Map.entry("claimedNetWeight", "500 g"),
                Map.entry("vegClassification", "veg"),
                Map.entry("nutrition", Map.ofEntries(
                        Map.entry("servingSize", "40 g"), Map.entry("calories", 152),
                        Map.entry("totalFat", 2.8), Map.entry("saturatedFat", 0.5),
                        Map.entry("transFat", 0.0), Map.entry("carbohydrates", 27.0),
                        Map.entry("totalSugar", 0.6), Map.entry("addedSugar", 0.0),
                        Map.entry("protein", 5.4), Map.entry("sodium", 4), Map.entry("fiber", 4.0)
                )),
                Map.entry("ingredients", List.of(Map.of(
                        "name", "100% Wholegrain Rolled Oats", "category", "Base Grain",
                        "purpose", "Primary grain", "plainExplanation", "Unrefined whole oats rich in beta-glucan fiber.",
                        "safetyRating", "safe"
                ))),
                Map.entry("healthAlerts", List.of()),
                Map.entry("dietaryFlags", Map.of("vegetarian", true, "vegan", true, "low-sugar", true)),
                Map.entry("alternatives", List.of()),
                Map.entry("complianceSummary", Map.of(
                        "score", 98, "status", "COMPLIANT", "mrp", "₹195.00 (incl. of all taxes)",
                        "batchNo", "HH-2026-99", "expiryDate", "12 Months",
                        "manufacturer", "HealthyHarvest Foods", "grievanceContact", "1800-111-222"
                ))
        ));

        MvcResult scanResult = mockMvc.perform(post("/api/v1/products/scan")
                        .header("Authorization", "Bearer " + citizenToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of("imageUrl", "data:image/png;base64,iVBORw0KGgo="))))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.data.name").value("HealthyHarvest Rolled Oats"))
                .andReturn();

        String productId = objectMapper.readTree(scanResult.getResponse().getContentAsString())
                .path("data").path("id").asText();

        MvcResult pdfResult = mockMvc.perform(get("/api/v1/products/" + productId + "/pdf")
                        .header("Authorization", "Bearer " + citizenToken))
                .andExpect(status().isOk())
                .andExpect(content().contentType(MediaType.APPLICATION_PDF))
                .andReturn();

        byte[] pdfBytes = pdfResult.getResponse().getContentAsByteArray();
        assertThat(new String(pdfBytes, 0, 4)).isEqualTo("%PDF");
    }

    @Test
    @Order(9)
    void tc09_citizenFoodConsumptionLoggingAndDeletion() throws Exception {
        String citizenToken = loginAndGetToken("priya.sharma@gmail.com", "ConsumerHealth@2026");

        String logPayload = objectMapper.writeValueAsString(Map.ofEntries(
                Map.entry("productId", "FP-SEED-01"),
                Map.entry("productName", "FreshBite Choco Delight Biscuits"),
                Map.entry("timestamp", "10:30 AM"),
                Map.entry("quantityServings", 2.0),
                Map.entry("totalGrams", 60),
                Map.entry("calories", 288),
                Map.entry("sugar", 22.4),
                Map.entry("fat", 12.4),
                Map.entry("saturatedFat", 6.8),
                Map.entry("protein", 3.6),
                Map.entry("sodium", 236)
        ));

        MvcResult created = mockMvc.perform(post("/api/v1/nutrition/logs")
                        .header("Authorization", "Bearer " + citizenToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(logPayload))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.calories").value(288))
                .andReturn();

        String logId = objectMapper.readTree(created.getResponse().getContentAsString())
                .path("data").path("id").asText();

        mockMvc.perform(get("/api/v1/nutrition/logs")
                        .header("Authorization", "Bearer " + citizenToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data[0].id").value(logId));

        mockMvc.perform(delete("/api/v1/nutrition/logs/" + logId)
                        .header("Authorization", "Bearer " + citizenToken))
                .andExpect(status().isOk());
    }

    @Test
    @Order(10)
    void tc10_aiFoodAssistantChatAndLiveAnalyticsEndpoints() throws Exception {
        String citizenToken = loginAndGetToken("priya.sharma@gmail.com", "ConsumerHealth@2026");
        String officerToken = loginAndGetToken("LMO-MP-412", "GovMetrology@2026");

        when(geminiService.chatWithFoodAssistant(anyString(), anyMap(), anyList()))
                .thenReturn("INS 322 (Soy Lecithin) is a plant-derived emulsifier rated safe by FSSAI.");

        mockMvc.perform(post("/api/v1/assistant/chat")
                        .header("Authorization", "Bearer " + citizenToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(Map.of(
                                "message", "What is INS 322?",
                                "productId", "FP-SEED-01"
                        ))))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.sender").value("assistant"))
                .andExpect(jsonPath("$.data.text").value("INS 322 (Soy Lecithin) is a plant-derived emulsifier rated safe by FSSAI."));

        mockMvc.perform(get("/api/v1/analytics/dashboard")
                        .header("Authorization", "Bearer " + officerToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.data.totalInspections").isNumber())
                .andExpect(jsonPath("$.data.complianceRatePercent").isNumber());
    }
}
