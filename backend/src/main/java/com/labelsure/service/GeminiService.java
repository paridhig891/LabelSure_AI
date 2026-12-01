package com.labelsure.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.labelsure.entity.ChatMessageEntity;
import com.labelsure.entity.ComplianceRuleEntity;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.client.HttpStatusCodeException;
import org.springframework.web.client.RestClient;

import java.net.URLDecoder;
import java.nio.charset.StandardCharsets;
import java.util.*;

@Service
public class GeminiService {

    private static final Logger log = LoggerFactory.getLogger(GeminiService.class);
    private final ObjectMapper objectMapper;

    public GeminiService(ObjectMapper objectMapper) {
        this.objectMapper = objectMapper;
    }

    @Value("${labelsure.gemini.api-key:}")
    private String apiKey;

    @Value("${labelsure.gemini.model:gemini-2.5-flash}")
    private String model;

    @Value("${labelsure.gemini.base-url:https://generativelanguage.googleapis.com/v1beta/models}")
    private String baseUrl;

    public boolean isConfigured() {
        return apiKey != null && !apiKey.isBlank() && !apiKey.contains("YOUR_GEMINI_API_KEY");
    }

    /**
     * Extracts food product details, nutrition, ingredients, health alerts, dietary flags,
     * healthier alternatives, and Legal Metrology compliance summary from a product label image.
     */
    public Map<String, Object> analyzeFoodLabelForConsumer(String imageDataUrl, List<String> userDietaryPrefs) {
        if (!isConfigured()) {
            throw new IllegalStateException("GEMINI_API_KEY is not configured in backend/.env. Please add your free-tier Gemini API key.");
        }

        String prefsStr = (userDietaryPrefs == null || userDietaryPrefs.isEmpty())
                ? "vegetarian"
                : String.join(", ", userDietaryPrefs);

        String prompt = """
                You are LabelSure AI, an expert Indian Food Safety (FSSAI), Nutrition, and Legal Metrology (Packaged Commodities Rules, 2011) analyzer.
                Analyze the provided packaged food label image carefully and extract ALL visible text, nutritional table values, ingredients list, and statutory declarations.
                User's dietary preferences: %s.

                Return ONLY a valid JSON object (no markdown fences, no extra commentary) matching this exact schema:
                {
                  "name": "Full product name",
                  "brand": "Brand / Manufacturer short name",
                  "category": "Product category",
                  "claimedNetWeight": "e.g. 120 g or Not visible",
                  "vegClassification": "veg | non-veg | egg | unknown",
                  "nutrition": {
                    "servingSize": "e.g. 30 g",
                    "calories": 0,
                    "totalFat": 0.0,
                    "saturatedFat": 0.0,
                    "transFat": 0.0,
                    "carbohydrates": 0.0,
                    "totalSugar": 0.0,
                    "addedSugar": 0.0,
                    "protein": 0.0,
                    "sodium": 0,
                    "fiber": 0.0
                  },
                  "ingredients": [
                    {
                      "name": "Ingredient name",
                      "insCode": "e.g. INS 322 or null",
                      "category": "e.g. Base Grain, Sweetener, Emulsifier, Preservative, Oil/Fat",
                      "purpose": "Short functional purpose",
                      "plainExplanation": "Simple 1-2 sentence explanation for a consumer",
                      "safetyRating": "safe | moderate | caution",
                      "dietarySuitability": {
                        "vegetarian": true,
                        "vegan": true,
                        "glutenFree": true
                      }
                    }
                  ],
                  "healthAlerts": [
                    {
                      "id": "HA-1",
                      "nutrient": "e.g. Added Sugar / Sodium / Saturated Fat",
                      "level": "HIGH | MODERATE | LOW",
                      "value": "e.g. 14g per serving",
                      "threshold": "e.g. WHO limit: 25g/day",
                      "alertType": "danger | warning | info",
                      "message": "Clear warning message",
                      "healthImpact": "Concise health impact explanation"
                    }
                  ],
                  "dietaryFlags": {
                    "vegetarian": true,
                    "vegan": false,
                    "gluten-free": false,
                    "dairy-free": false,
                    "halal": true,
                    "nut-free": true,
                    "low-sugar": false,
                    "low-sodium": true,
                    "keto": false
                  },
                  "alternatives": [
                    {
                      "id": "ALT-1",
                      "name": "Healthier Indian market alternative name",
                      "brand": "Brand name",
                      "category": "Same category",
                      "calories": 110,
                      "sugar": 2.0,
                      "sodium": 80,
                      "protein": 4.5,
                      "healthyHighlight": "Why it is healthier",
                      "dietaryBadges": ["Vegetarian", "Low Sugar"]
                    }
                  ],
                  "complianceSummary": {
                    "score": 85,
                    "status": "COMPLIANT | POTENTIAL_VIOLATIONS | REQUIRES_REVIEW",
                    "mrp": "e.g. ₹40.00 (incl. of all taxes) or Not visible",
                    "batchNo": "Detected batch/lot or Not visible",
                    "expiryDate": "Detected best before/expiry or Not visible",
                    "manufacturer": "Detected manufacturer & address or Not visible",
                    "grievanceContact": "Detected phone/email or Not visible"
                  }
                }
                """.formatted(prefsStr);

        List<Map<String, Object>> parts = new ArrayList<>();
        parts.add(Map.of("text", prompt));
        addImageOrSvgPart(parts, imageDataUrl, "Primary Product Label");

        String rawJson = callGemini(parts, true);
        return parseJsonObject(rawJson);
    }

    /**
     * Analyzes packaged commodity images for Legal Metrology Officer enforcement under PCR 2011.
     */
    public Map<String, Object> analyzePackageForOfficer(
            String pdpImage,
            String rearImage,
            String sideImage,
            String productName,
            String brand,
            String category,
            String claimedNetWeight,
            List<ComplianceRuleEntity> activeRules) {

        if (!isConfigured()) {
            throw new IllegalStateException("GEMINI_API_KEY is not configured in backend/.env. Please add your free-tier Gemini API key.");
        }

        StringBuilder rulesContext = new StringBuilder();
        for (ComplianceRuleEntity r : activeRules) {
            rulesContext.append(String.format("- %s | %s | %s | Severity: %s | %s%n",
                    r.getRuleId(), r.getStatutoryClause(), r.getField(), r.getSeverity(), r.getDescription()));
        }

        String prompt = """
                You are LabelSure AI, an official Legal Metrology (Packaged Commodities) Rules, 2011 compliance inspection engine for Government of India enforcement officers.
                Product Metadata provided by Officer:
                - Name: %s
                - Brand: %s
                - Category: %s
                - Claimed Net Weight: %s

                Active Statutory Rules to evaluate:
                %s

                Inspect the uploaded package image(s) and extract all mandatory Rule 6 & Rule 7 declarations, estimate font heights in mm, identify placement zones, provide normalized bounding boxes (0-100 percentage), and list any detected violations or items requiring physical verification.

                Return ONLY a valid JSON object (no markdown fences) matching this exact schema:
                {
                  "status": "COMPLIANT | POTENTIAL_VIOLATIONS | REQUIRES_REVIEW",
                  "scoreBreakdown": {
                    "mandatoryDeclarations": 90,
                    "formattingAndTax": 88,
                    "readabilityAndFont": 85,
                    "placementAndVisibility": 90,
                    "overall": 88
                  },
                  "declarations": [
                    {
                      "id": "DEC-01",
                      "field": "Generic / Common Name",
                      "statutoryRule": "Rule 6(1)(b)",
                      "detectedValue": "Exact text seen on label or MISSING",
                      "confidence": 94.5,
                      "status": "PASS | POTENTIAL_VIOLATION | REVIEW",
                      "estimatedFontHeightMm": 2.8,
                      "minStatutoryHeightMm": 2.0,
                      "placementZone": "PDP | SIDE_PANEL | REAR_PANEL | TOP_LID",
                      "readabilityScore": 92,
                      "evidenceSnippet": "Quoted OCR snippet",
                      "notes": "Short observation",
                      "boundingBox": {
                        "id": "bb-1",
                        "x": 15,
                        "y": 20,
                        "width": 45,
                        "height": 8,
                        "label": "Generic Name (Rule 6(1)(b))",
                        "status": "PASS | POTENTIAL_VIOLATION | REVIEW",
                        "detectedText": "Exact text"
                      }
                    }
                  ],
                  "violations": [
                    {
                      "id": "VIOL-01",
                      "ruleId": "Matching ruleId from active rules",
                      "ruleName": "Rule name",
                      "statutoryClause": "e.g. Rule 6(1)(e)",
                      "severity": "HIGH | MEDIUM | LOW",
                      "title": "Short violation title",
                      "explanation": "Detailed statutory explanation",
                      "detectedEvidence": "What was observed or missing",
                      "confidence": 89.0,
                      "recommendedAction": "Action for Legal Metrology Officer",
                      "category": "Missing Declaration | MRP & Tax | Net Quantity | Date & Shelf Life | Consumer Care | Readability & Font | Placement",
                      "status": "DETECTED | REQUIRES_PHYSICAL_VERIFICATION",
                      "boundingBoxId": "bb-1"
                    }
                  ]
                }
                """.formatted(
                safeStr(productName), safeStr(brand), safeStr(category), safeStr(claimedNetWeight),
                rulesContext.toString()
        );

        List<Map<String, Object>> parts = new ArrayList<>();
        parts.add(Map.of("text", prompt));
        if (pdpImage != null && !pdpImage.isBlank()) {
            addImageOrSvgPart(parts, pdpImage, "Principal Display Panel (PDP)");
        }
        if (rearImage != null && !rearImage.isBlank()) {
            addImageOrSvgPart(parts, rearImage, "Rear / Nutrition Panel");
        }
        if (sideImage != null && !sideImage.isBlank()) {
            addImageOrSvgPart(parts, sideImage, "Side / Top Panel");
        }

        String rawJson = callGemini(parts, true);
        return parseJsonObject(rawJson);
    }

    /**
     * Interactive AI Food & Legal Metrology Assistant powered by Gemini.
     */
    public String chatWithFoodAssistant(String userQuery, Map<String, Object> productContext, List<ChatMessageEntity> history) {
        if (!isConfigured()) {
            throw new IllegalStateException("GEMINI_API_KEY is not configured in backend/.env.");
        }

        StringBuilder ctx = new StringBuilder();
        ctx.append("You are LabelSure AI Food & Packaging Assistant. Be accurate, concise, helpful, and format with clean Markdown bullet points.\n");
        if (productContext != null && !productContext.isEmpty()) {
            ctx.append("Currently Scanned Product Context:\n");
            ctx.append("- Name: ").append(productContext.getOrDefault("name", "Unknown")).append("\n");
            ctx.append("- Brand: ").append(productContext.getOrDefault("brand", "Unknown")).append("\n");
            ctx.append("- Category: ").append(productContext.getOrDefault("category", "Unknown")).append("\n");
            ctx.append("- Veg Classification: ").append(productContext.getOrDefault("vegClassification", "unknown")).append("\n");
            ctx.append("- Nutrition: ").append(productContext.get("nutrition")).append("\n");
            ctx.append("- Ingredients: ").append(productContext.get("ingredients")).append("\n");
            ctx.append("- Health Alerts: ").append(productContext.get("healthAlerts")).append("\n");
        }

        if (history != null && !history.isEmpty()) {
            ctx.append("\nRecent Conversation:\n");
            int start = Math.max(0, history.size() - 6);
            for (int i = start; i < history.size(); i++) {
                ChatMessageEntity msg = history.get(i);
                ctx.append(msg.getSender().toUpperCase()).append(": ").append(msg.getText()).append("\n");
            }
        }

        ctx.append("\nUSER QUESTION: ").append(userQuery);

        List<Map<String, Object>> parts = List.of(Map.of("text", ctx.toString()));
        return callGemini(parts, false);
    }

    private void addImageOrSvgPart(List<Map<String, Object>> parts, String dataUrl, String label) {
        if (dataUrl == null || dataUrl.isBlank()) return;

        if (dataUrl.startsWith("data:image/svg+xml")) {
            // Decode SVG XML text so Gemini can read the embedded label declarations directly
            String decodedSvg = decodeSvgDataUrl(dataUrl);
            parts.add(Map.of("text", "\n[" + label + " - SVG Label Markup]:\n" + decodedSvg));
            return;
        }

        if (dataUrl.startsWith("data:")) {
            int commaIdx = dataUrl.indexOf(',');
            if (commaIdx > 0) {
                String meta = dataUrl.substring(5, commaIdx);
                String mimeType = meta.contains(";") ? meta.substring(0, meta.indexOf(';')) : meta;
                String base64Data = dataUrl.substring(commaIdx + 1);
                parts.add(Map.of(
                        "inline_data", Map.of(
                                "mime_type", mimeType,
                                "data", base64Data
                        )
                ));
                return;
            }
        }

        // Plain base64 fallback (assume jpeg)
        parts.add(Map.of(
                "inline_data", Map.of(
                        "mime_type", "image/jpeg",
                        "data", dataUrl
                )
        ));
    }

    private String decodeSvgDataUrl(String dataUrl) {
        try {
            int commaIdx = dataUrl.indexOf(',');
            if (commaIdx < 0) return dataUrl;
            String header = dataUrl.substring(0, commaIdx);
            String payload = dataUrl.substring(commaIdx + 1);
            if (header.contains("base64")) {
                return new String(Base64.getDecoder().decode(payload), StandardCharsets.UTF_8);
            }
            return URLDecoder.decode(payload, StandardCharsets.UTF_8);
        } catch (Exception e) {
            return dataUrl;
        }
    }

    private String callGemini(List<Map<String, Object>> parts, boolean expectJson) {
        Map<String, Object> generationConfig = new LinkedHashMap<>();
        generationConfig.put("temperature", expectJson ? 0.2 : 0.5);
        if (expectJson) {
            generationConfig.put("responseMimeType", "application/json");
        }

        Map<String, Object> requestBody = Map.of(
                "contents", List.of(Map.of("parts", parts)),
                "generationConfig", generationConfig
        );

        // Try configured primary model, then free-tier fallback models on 503/429 high-demand errors
        List<String> candidateModels = new ArrayList<>();
        candidateModels.add(model);
        for (String fallback : List.of(
                "gemini-3-flash-preview",
                "gemini-3.1-flash-lite-preview",
                "gemini-2.5-flash",
                "gemini-2.5-flash-lite",
                "gemini-flash-latest",
                "gemini-flash-lite-latest"
        )) {
            if (!candidateModels.contains(fallback)) {
                candidateModels.add(fallback);
            }
        }

        RestClient restClient = RestClient.create();
        Exception lastException = null;

        for (String candidateModel : candidateModels) {
            for (int attempt = 1; attempt <= 2; attempt++) {
                String url = String.format("%s/%s:generateContent?key=%s", baseUrl, candidateModel, apiKey.trim());
                try {
                    String responseStr = restClient.post()
                            .uri(url)
                            .contentType(MediaType.APPLICATION_JSON)
                            .body(requestBody)
                            .retrieve()
                            .body(String.class);

                    JsonNode root = objectMapper.readTree(responseStr);
                    JsonNode candidates = root.path("candidates");
                    if (candidates.isArray() && !candidates.isEmpty()) {
                        JsonNode textNode = candidates.get(0).path("content").path("parts").get(0).path("text");
                        if (!textNode.isMissingNode()) {
                            return textNode.asText();
                        }
                    }
                    throw new RuntimeException("Empty response from Gemini API (" + candidateModel + ")");
                } catch (HttpStatusCodeException httpEx) {
                    lastException = httpEx;
                    int code = httpEx.getStatusCode().value();
                    log.warn("Gemini model {} attempt {} returned HTTP {}: {}", candidateModel, attempt, code, httpEx.getMessage());
                    if (code == 503 || code == 429) {
                        try {
                            Thread.sleep(700L * attempt);
                        } catch (InterruptedException ie) {
                            Thread.currentThread().interrupt();
                        }
                        if (attempt == 1) continue; // retry once on same model, then fall back to next model
                        break;
                    } else if (code == 404) {
                        break; // try next model
                    } else {
                        throw new RuntimeException("Gemini API error (" + code + "): " + httpEx.getResponseBodyAsString(), httpEx);
                    }
                } catch (Exception e) {
                    lastException = e;
                    log.warn("Gemini model {} attempt {} failed: {}", candidateModel, attempt, e.getMessage());
                    break;
                }
            }
        }

        throw new RuntimeException("All free-tier Gemini models are temporarily busy. Please try again in a few seconds. Last error: "
                + (lastException != null ? lastException.getMessage() : "Unknown"), lastException);
    }

    @SuppressWarnings("unchecked")
    private Map<String, Object> parseJsonObject(String raw) {
        try {
            String cleaned = raw.trim();
            if (cleaned.startsWith("```json")) {
                cleaned = cleaned.substring(7);
            } else if (cleaned.startsWith("```")) {
                cleaned = cleaned.substring(3);
            }
            if (cleaned.endsWith("```")) {
                cleaned = cleaned.substring(0, cleaned.length() - 3);
            }
            return objectMapper.readValue(cleaned.trim(), Map.class);
        } catch (Exception e) {
            log.error("Invalid JSON returned by Gemini: {}", raw, e);
            throw new RuntimeException("Gemini returned invalid JSON structure", e);
        }
    }

    private String safeStr(String s) {
        return s != null && !s.isBlank() ? s : "Not specified";
    }
}
