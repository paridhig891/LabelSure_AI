package com.labelsure.controller;

import com.labelsure.dto.ApiResponse;
import com.labelsure.entity.FoodProductEntity;
import com.labelsure.entity.UserEntity;
import com.labelsure.repository.FoodProductRepository;
import com.labelsure.service.GeminiService;
import com.labelsure.service.PdfReportService;
import com.labelsure.util.JsonHelper;
import lombok.Data;
import lombok.RequiredArgsConstructor;
import org.springframework.http.*;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.time.Instant;
import java.util.*;

@RestController
@RequestMapping("/api/v1/products")
@RequiredArgsConstructor
public class ProductController {

    private final FoodProductRepository productRepository;
    private final GeminiService geminiService;
    private final PdfReportService pdfReportService;
    private final JsonHelper jsonHelper;

    @GetMapping
    public ResponseEntity<ApiResponse<List<Map<String, Object>>>> getProducts(@AuthenticationPrincipal UserEntity user) {
        List<FoodProductEntity> list = user != null
                ? productRepository.findByUserIdIsNullOrUserIdOrderByCreatedAtDesc(user.getId())
                : productRepository.findAllByOrderByCreatedAtDesc();
        return ResponseEntity.ok(ApiResponse.ok(list.stream().map(this::toDto).toList()));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<Map<String, Object>>> getProduct(@PathVariable String id) {
        return productRepository.findById(id)
                .map(p -> ResponseEntity.ok(ApiResponse.ok(toDto(p))))
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping("/scan")
    public ResponseEntity<ApiResponse<Map<String, Object>>> scanProduct(
            @AuthenticationPrincipal UserEntity user,
            @RequestBody ScanProductRequest request) {
        if (request.getImageUrl() == null || request.getImageUrl().isBlank()) {
            return ResponseEntity.badRequest().body(ApiResponse.fail("Product label image is required."));
        }

        List<String> prefs = user != null ? jsonHelper.toStringList(user.getDietaryPreferencesJson()) : List.of();
        Map<String, Object> aiData;
        try {
            aiData = geminiService.analyzeFoodLabelForConsumer(request.getImageUrl(), prefs);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_GATEWAY)
                    .body(ApiResponse.fail("Gemini Vision analysis failed: " + e.getMessage()));
        }

        String id = "FP-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase();
        FoodProductEntity entity = FoodProductEntity.builder()
                .id(id)
                .userId(user != null ? user.getId() : null)
                .name(String.valueOf(aiData.getOrDefault("name", "Scanned Packaged Food")))
                .brand(String.valueOf(aiData.getOrDefault("brand", "Unknown Brand")))
                .category(String.valueOf(aiData.getOrDefault("category", "Packaged Food")))
                .claimedNetWeight(String.valueOf(aiData.getOrDefault("claimedNetWeight", "Not visible")))
                .imageUrl(request.getImageUrl())
                .vegClassification(String.valueOf(aiData.getOrDefault("vegClassification", "unknown")))
                .nutritionJson(jsonHelper.toJson(aiData.getOrDefault("nutrition", Map.of())))
                .ingredientsJson(jsonHelper.toJson(aiData.getOrDefault("ingredients", List.of())))
                .healthAlertsJson(jsonHelper.toJson(aiData.getOrDefault("healthAlerts", List.of())))
                .dietaryFlagsJson(jsonHelper.toJson(aiData.getOrDefault("dietaryFlags", Map.of())))
                .alternativesJson(jsonHelper.toJson(aiData.getOrDefault("alternatives", List.of())))
                .complianceSummaryJson(jsonHelper.toJson(aiData.getOrDefault("complianceSummary", Map.of())))
                .createdAt(Instant.now())
                .build();

        productRepository.save(entity);
        return ResponseEntity.status(HttpStatus.CREATED).body(ApiResponse.ok(toDto(entity), "Product label analyzed"));
    }

    @GetMapping("/{id}/pdf")
    public ResponseEntity<byte[]> downloadProductPdf(@PathVariable String id) {
        Optional<FoodProductEntity> opt = productRepository.findById(id);
        if (opt.isEmpty()) return ResponseEntity.notFound().build();

        byte[] pdfBytes = pdfReportService.generateConsumerProductPdf(opt.get());
        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_PDF);
        headers.setContentDisposition(ContentDisposition.attachment()
                .filename("LabelSure_Food_Report_" + id + ".pdf")
                .build());
        return new ResponseEntity<>(pdfBytes, headers, HttpStatus.OK);
    }

    public Map<String, Object> toDto(FoodProductEntity p) {
        Map<String, Object> dto = new LinkedHashMap<>();
        dto.put("id", p.getId());
        dto.put("name", p.getName());
        dto.put("brand", p.getBrand());
        dto.put("category", p.getCategory());
        dto.put("claimedNetWeight", p.getClaimedNetWeight());
        dto.put("imageUrl", p.getImageUrl());
        dto.put("vegClassification", p.getVegClassification());
        dto.put("nutrition", jsonHelper.toMap(p.getNutritionJson()));
        dto.put("ingredients", jsonHelper.toListOfMaps(p.getIngredientsJson()));
        dto.put("healthAlerts", jsonHelper.toListOfMaps(p.getHealthAlertsJson()));
        dto.put("dietaryFlags", jsonHelper.toMap(p.getDietaryFlagsJson()));
        dto.put("alternatives", jsonHelper.toListOfMaps(p.getAlternativesJson()));
        dto.put("complianceSummary", jsonHelper.toMap(p.getComplianceSummaryJson()));
        return dto;
    }

    @Data
    public static class ScanProductRequest {
        private String imageUrl;
    }
}
