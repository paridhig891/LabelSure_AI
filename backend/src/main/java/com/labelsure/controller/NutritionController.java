package com.labelsure.controller;

import com.labelsure.dto.ApiResponse;
import com.labelsure.entity.ConsumptionLogEntity;
import com.labelsure.entity.UserEntity;
import com.labelsure.repository.ConsumptionLogRepository;
import lombok.Data;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.time.Instant;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/nutrition")
@RequiredArgsConstructor
public class NutritionController {

    private final ConsumptionLogRepository logRepository;

    @GetMapping("/logs")
    public ResponseEntity<ApiResponse<List<ConsumptionLogEntity>>> getLogs(@AuthenticationPrincipal UserEntity user) {
        if (user == null) return ResponseEntity.ok(ApiResponse.ok(List.of()));
        return ResponseEntity.ok(ApiResponse.ok(logRepository.findByUserIdOrderByLoggedAtDesc(user.getId())));
    }

    @PostMapping("/logs")
    public ResponseEntity<ApiResponse<ConsumptionLogEntity>> addLog(
            @AuthenticationPrincipal UserEntity user,
            @RequestBody CreateLogRequest req) {
        ConsumptionLogEntity entity = ConsumptionLogEntity.builder()
                .id("LOG-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase())
                .userId(user != null ? user.getId() : "ANON")
                .productId(req.getProductId())
                .productName(req.getProductName())
                .timestamp(req.getTimestamp() != null ? req.getTimestamp() : Instant.now().toString())
                .quantityServings(req.getQuantityServings())
                .totalGrams(req.getTotalGrams())
                .calories(req.getCalories())
                .sugar(req.getSugar())
                .fat(req.getFat())
                .saturatedFat(req.getSaturatedFat())
                .protein(req.getProtein())
                .sodium(req.getSodium())
                .loggedAt(Instant.now())
                .build();
        return ResponseEntity.ok(ApiResponse.ok(logRepository.save(entity), "Consumption logged"));
    }

    @DeleteMapping("/logs/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteLog(@PathVariable String id) {
        if (!logRepository.existsById(id)) return ResponseEntity.notFound().build();
        logRepository.deleteById(id);
        return ResponseEntity.ok(ApiResponse.ok(null, "Log deleted"));
    }

    @DeleteMapping("/logs")
    @Transactional
    public ResponseEntity<ApiResponse<Void>> clearLogs(@AuthenticationPrincipal UserEntity user) {
        if (user != null) {
            logRepository.deleteByUserId(user.getId());
        }
        return ResponseEntity.ok(ApiResponse.ok(null, "Logs cleared"));
    }

    @Data
    public static class CreateLogRequest {
        private String productId;
        private String productName;
        private String timestamp;
        private double quantityServings;
        private int totalGrams;
        private int calories;
        private double sugar;
        private double fat;
        private double saturatedFat;
        private double protein;
        private int sodium;
    }
}
