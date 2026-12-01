package com.labelsure.controller;

import com.labelsure.dto.ApiResponse;
import com.labelsure.entity.ComplianceRuleEntity;
import com.labelsure.entity.InspectionEntity;
import com.labelsure.entity.UserEntity;
import com.labelsure.repository.ComplianceRuleRepository;
import com.labelsure.repository.InspectionRepository;
import com.labelsure.service.GeminiService;
import com.labelsure.service.PdfReportService;
import com.labelsure.util.JsonHelper;
import lombok.Data;
import lombok.RequiredArgsConstructor;
import org.springframework.http.*;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.time.Instant;
import java.util.*;

@RestController
@RequestMapping("/api/v1/inspections")
@RequiredArgsConstructor
public class InspectionController {

    private final InspectionRepository inspectionRepository;
    private final ComplianceRuleRepository ruleRepository;
    private final GeminiService geminiService;
    private final PdfReportService pdfReportService;
    private final JsonHelper jsonHelper;

    @GetMapping
    public ResponseEntity<ApiResponse<Map<String, Object>>> getInspections(
            @RequestParam(required = false) String search,
            @RequestParam(required = false) String status,
            @RequestParam(required = false) String category) {

        List<InspectionEntity> all = inspectionRepository.findAllByOrderByInspectionDateDesc();
        List<Map<String, Object>> filtered = all.stream()
                .map(this::toDto)
                .filter(dto -> {
                    if (search != null && !search.isBlank()) {
                        String q = search.toLowerCase();
                        @SuppressWarnings("unchecked")
                        Map<String, Object> prod = (Map<String, Object>) dto.get("product");
                        String pName = prod != null ? String.valueOf(prod.getOrDefault("name", "")).toLowerCase() : "";
                        String pBrand = prod != null ? String.valueOf(prod.getOrDefault("brand", "")).toLowerCase() : "";
                        String id = String.valueOf(dto.getOrDefault("id", "")).toLowerCase();
                        String insp = String.valueOf(dto.getOrDefault("inspectorName", "")).toLowerCase();
                        if (!id.contains(q) && !pName.contains(q) && !pBrand.contains(q) && !insp.contains(q)) {
                            return false;
                        }
                    }
                    if (status != null && !status.isBlank() && !"ALL".equalsIgnoreCase(status)) {
                        if (!status.equalsIgnoreCase(String.valueOf(dto.get("status")))) return false;
                    }
                    if (category != null && !category.isBlank() && !"ALL".equalsIgnoreCase(category)) {
                        @SuppressWarnings("unchecked")
                        Map<String, Object> prod = (Map<String, Object>) dto.get("product");
                        String pCat = prod != null ? String.valueOf(prod.getOrDefault("category", "")) : "";
                        if (!category.equalsIgnoreCase(pCat)) return false;
                    }
                    return true;
                })
                .toList();

        return ResponseEntity.ok(ApiResponse.ok(Map.of(
                "inspections", filtered,
                "total", filtered.size()
        )));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<Map<String, Object>>> getById(@PathVariable String id) {
        return inspectionRepository.findById(id)
                .map(e -> ResponseEntity.ok(ApiResponse.ok(toDto(e))))
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    @PreAuthorize("hasRole('INSPECTOR')")
    public ResponseEntity<ApiResponse<Map<String, Object>>> createInspection(
            @AuthenticationPrincipal UserEntity officer,
            @RequestBody CreateInspectionRequest request) {

        long startMs = System.currentTimeMillis();
        String pdpImage = request.getImages() != null ? request.getImages().getPdpImage() : null;
        String rearImage = request.getImages() != null ? request.getImages().getRearImage() : null;
        String sideImage = request.getImages() != null ? request.getImages().getSideImage() : null;

        if (pdpImage == null || pdpImage.isBlank()) {
            return ResponseEntity.badRequest().body(ApiResponse.fail("Principal Display Panel (PDP) image is required."));
        }

        List<ComplianceRuleEntity> activeRules = ruleRepository.findByActiveTrue();
        Map<String, Object> aiResult;
        try {
            aiResult = geminiService.analyzePackageForOfficer(
                    pdpImage, rearImage, sideImage,
                    request.getProductName(), request.getBrand(),
                    request.getCategory(), request.getClaimedNetWeight(),
                    activeRules
            );
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_GATEWAY)
                    .body(ApiResponse.fail("Gemini Vision analysis failed: " + e.getMessage()));
        }

        long elapsed = System.currentTimeMillis() - startMs;
        String inspId = "INSP-2026-" + (1000 + new Random().nextInt(9000));

        Map<String, Object> productMeta = new LinkedHashMap<>();
        productMeta.put("id", "PROD-" + (1000 + new Random().nextInt(9000)));
        productMeta.put("name", request.getProductName());
        productMeta.put("brand", request.getBrand());
        productMeta.put("category", request.getCategory());
        productMeta.put("batchNumber", request.getBatchNumber());
        productMeta.put("claimedNetWeight", request.getClaimedNetWeight());
        productMeta.put("sampleLocation", request.getSampleLocation());

        @SuppressWarnings("unchecked")
        Map<String, Object> scoreBreakdown = (Map<String, Object>) aiResult.getOrDefault("scoreBreakdown", Map.of(
                "mandatoryDeclarations", 85,
                "formattingAndTax", 85,
                "readabilityAndFont", 80,
                "placementAndVisibility", 85,
                "overall", 84
        ));
        int overallScore = ((Number) scoreBreakdown.getOrDefault("overall", 84)).intValue();
        String status = String.valueOf(aiResult.getOrDefault("status", "REQUIRES_REVIEW"));

        InspectionEntity entity = InspectionEntity.builder()
                .id(inspId)
                .inspectionDate(Instant.now().toString())
                .productJson(jsonHelper.toJson(productMeta))
                .imageUrl(pdpImage)
                .rearImageUrl(rearImage)
                .sideImageUrl(sideImage)
                .inspectorId(officer != null ? officer.getBadgeNumber() : "LMO-MP-412")
                .inspectorName(officer != null ? officer.getName() : "Legal Metrology Officer")
                .status(status)
                .overallScore(overallScore)
                .scoreBreakdownJson(jsonHelper.toJson(scoreBreakdown))
                .declarationsJson(jsonHelper.toJson(aiResult.getOrDefault("declarations", List.of())))
                .violationsJson(jsonHelper.toJson(aiResult.getOrDefault("violations", List.of())))
                .ruleEngineVersion("2026.1")
                .processingTimeMs(elapsed)
                .build();

        inspectionRepository.save(entity);
        return ResponseEntity.status(HttpStatus.CREATED).body(ApiResponse.ok(toDto(entity), "Inspection completed"));
    }

    @PostMapping("/{id}/review")
    @PreAuthorize("hasRole('INSPECTOR')")
    public ResponseEntity<ApiResponse<Map<String, Object>>> submitReview(
            @PathVariable String id,
            @RequestBody Map<String, Object> review) {
        return inspectionRepository.findById(id)
                .map(entity -> {
                    entity.setInspectorReviewJson(jsonHelper.toJson(review));
                    String finalStatus = String.valueOf(review.getOrDefault("finalStatus", ""));
                    if ("COMPLIANT_CLEARED".equals(finalStatus)) {
                        entity.setStatus("COMPLIANT");
                    } else if ("NOTICE_TO_BE_ISSUED".equals(finalStatus) || "SEIZED_FOR_LAB_TEST".equals(finalStatus)) {
                        entity.setStatus("POTENTIAL_VIOLATIONS");
                    } else if ("FURTHER_PHYSICAL_INSPECTION".equals(finalStatus)) {
                        entity.setStatus("REQUIRES_REVIEW");
                    }
                    inspectionRepository.save(entity);
                    return ResponseEntity.ok(ApiResponse.ok(toDto(entity), "Review recorded"));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/{id}/declarations/{declarationId}")
    @PreAuthorize("hasRole('INSPECTOR')")
    public ResponseEntity<ApiResponse<Map<String, Object>>> updateDeclaration(
            @PathVariable String id,
            @PathVariable String declarationId,
            @RequestBody Map<String, Object> updatedData) {
        Optional<InspectionEntity> opt = inspectionRepository.findById(id);
        if (opt.isEmpty()) return ResponseEntity.notFound().build();

        InspectionEntity entity = opt.get();
        List<Map<String, Object>> decs = jsonHelper.toListOfMaps(entity.getDeclarationsJson());
        Map<String, Object> updatedDec = null;

        for (Map<String, Object> d : decs) {
            if (declarationId.equals(String.valueOf(d.get("id")))) {
                d.putAll(updatedData);
                updatedDec = d;
                break;
            }
        }
        if (updatedDec == null) return ResponseEntity.notFound().build();

        entity.setDeclarationsJson(jsonHelper.toJson(decs));
        inspectionRepository.save(entity);
        return ResponseEntity.ok(ApiResponse.ok(updatedDec, "Declaration updated"));
    }

    @GetMapping("/{id}/pdf")
    public ResponseEntity<byte[]> downloadPdf(@PathVariable String id) {
        Optional<InspectionEntity> opt = inspectionRepository.findById(id);
        if (opt.isEmpty()) return ResponseEntity.notFound().build();

        byte[] pdfBytes = pdfReportService.generateOfficerInspectionPdf(opt.get());
        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_PDF);
        headers.setContentDisposition(ContentDisposition.attachment()
                .filename("LabelSure_Certificate_" + id + ".pdf")
                .build());
        return new ResponseEntity<>(pdfBytes, headers, HttpStatus.OK);
    }

    public Map<String, Object> toDto(InspectionEntity e) {
        Map<String, Object> dto = new LinkedHashMap<>();
        dto.put("id", e.getId());
        dto.put("inspectionDate", e.getInspectionDate());
        dto.put("product", jsonHelper.toMap(e.getProductJson()));
        dto.put("imageUrl", e.getImageUrl());
        if (e.getImageDimensionsJson() != null) {
            dto.put("imageDimensions", jsonHelper.toMap(e.getImageDimensionsJson()));
        }
        dto.put("inspectorId", e.getInspectorId());
        dto.put("inspectorName", e.getInspectorName());
        dto.put("status", e.getStatus());
        dto.put("overallScore", e.getOverallScore());
        dto.put("scoreBreakdown", jsonHelper.toMap(e.getScoreBreakdownJson()));
        dto.put("declarations", jsonHelper.toListOfMaps(e.getDeclarationsJson()));
        dto.put("violations", jsonHelper.toListOfMaps(e.getViolationsJson()));
        if (e.getInspectorReviewJson() != null && !e.getInspectorReviewJson().isBlank()) {
            dto.put("inspectorReview", jsonHelper.toMap(e.getInspectorReviewJson()));
        }
        dto.put("ruleEngineVersion", e.getRuleEngineVersion());
        dto.put("processingTimeMs", e.getProcessingTimeMs());
        return dto;
    }

    @Data
    public static class CreateInspectionRequest {
        private String productName;
        private String brand;
        private String category;
        private String batchNumber;
        private String claimedNetWeight;
        private String sampleLocation;
        private ImagesPayload images;
        private String inspectorNotes;

        @Data
        public static class ImagesPayload {
            private String pdpImage;
            private String rearImage;
            private String sideImage;
        }
    }
}
