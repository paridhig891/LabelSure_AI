package com.labelsure.controller;

import com.labelsure.dto.ApiResponse;
import com.labelsure.entity.InspectionEntity;
import com.labelsure.repository.InspectionRepository;
import com.labelsure.util.JsonHelper;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.time.Instant;
import java.time.ZoneId;
import java.time.format.DateTimeFormatter;
import java.util.*;

@RestController
@RequestMapping("/api/v1/analytics")
@RequiredArgsConstructor
public class AnalyticsController {

    private final InspectionRepository inspectionRepository;
    private final JsonHelper jsonHelper;

    private static final String[] BAR_COLORS = {"#ef4444", "#f97316", "#f59e0b", "#eab308", "#06b6d4", "#3b82f6"};

    @GetMapping("/dashboard")
    public ResponseEntity<ApiResponse<Map<String, Object>>> getDashboard() {
        List<InspectionEntity> all = inspectionRepository.findAll();
        int total = all.size();
        long compliant = all.stream().filter(i -> "COMPLIANT".equals(i.getStatus())).count();
        long violations = all.stream().filter(i -> "POTENTIAL_VIOLATIONS".equals(i.getStatus())).count();
        long review = all.stream().filter(i -> "REQUIRES_REVIEW".equals(i.getStatus())).count();

        double rate = total > 0 ? Math.round((compliant * 1000.0) / total) / 10.0 : 0.0;
        double avgSec = total > 0
                ? Math.round((all.stream().mapToLong(InspectionEntity::getProcessingTimeMs).average().orElse(1500)) / 10.0) / 100.0
                : 0.0;

        return ResponseEntity.ok(ApiResponse.ok(Map.of(
                "totalInspections", total,
                "compliantCount", compliant,
                "potentialViolationsCount", violations,
                "requiresReviewCount", review,
                "complianceRatePercent", rate,
                "averageProcessingTimeSec", avgSec
        )));
    }

    @GetMapping("/trends")
    public ResponseEntity<ApiResponse<List<Map<String, Object>>>> getTrends() {
        List<InspectionEntity> all = inspectionRepository.findAllByOrderByInspectionDateDesc();
        DateTimeFormatter fmt = DateTimeFormatter.ofPattern("dd MMM").withZone(ZoneId.of("Asia/Kolkata"));
        Map<String, int[]> byDay = new LinkedHashMap<>();

        for (InspectionEntity e : all) {
            String label = "Recent";
            try {
                label = fmt.format(Instant.parse(e.getInspectionDate()));
            } catch (Exception ignored) {
                if (e.getInspectionDate() != null && e.getInspectionDate().length() >= 10) {
                    label = e.getInspectionDate().substring(0, 10);
                }
            }
            int[] counts = byDay.computeIfAbsent(label, k -> new int[2]);
            counts[0]++; // total
            if ("COMPLIANT".equals(e.getStatus())) counts[1]++; // compliant
        }

        List<Map<String, Object>> result = new ArrayList<>();
        byDay.forEach((month, c) -> result.add(Map.of(
                "month", month,
                "total", c[0],
                "compliant", c[1]
        )));
        Collections.reverse(result);
        return ResponseEntity.ok(ApiResponse.ok(result));
    }

    @GetMapping("/violation-categories")
    public ResponseEntity<ApiResponse<List<Map<String, Object>>>> getViolationCategories() {
        List<InspectionEntity> all = inspectionRepository.findAll();
        Map<String, Integer> counts = new LinkedHashMap<>();
        for (InspectionEntity e : all) {
            List<Map<String, Object>> viols = jsonHelper.toListOfMaps(e.getViolationsJson());
            for (Map<String, Object> v : viols) {
                String cat = String.valueOf(v.getOrDefault("category", "Other"));
                counts.merge(cat, 1, Integer::sum);
            }
        }
        List<Map<String, Object>> result = new ArrayList<>();
        int idx = 0;
        for (Map.Entry<String, Integer> entry : counts.entrySet()) {
            result.add(Map.of(
                    "category", entry.getKey(),
                    "count", entry.getValue(),
                    "color", BAR_COLORS[idx % BAR_COLORS.length]
            ));
            idx++;
        }
        return ResponseEntity.ok(ApiResponse.ok(result));
    }

    @GetMapping("/regions")
    public ResponseEntity<ApiResponse<List<Map<String, Object>>>> getRegions() {
        List<InspectionEntity> all = inspectionRepository.findAll();
        Map<String, int[]> regionStats = new LinkedHashMap<>();
        Map<String, String> stateMap = new LinkedHashMap<>();

        for (InspectionEntity e : all) {
            Map<String, Object> prod = jsonHelper.toMap(e.getProductJson());
            String loc = String.valueOf(prod.getOrDefault("sampleLocation", "Regional Division"));
            String[] parts = loc.split(",");
            String district = parts.length > 1 ? parts[parts.length - 2].trim() : loc.trim();
            String state = parts.length > 1 ? parts[parts.length - 1].trim() : "India";

            stateMap.putIfAbsent(district, state);
            int[] s = regionStats.computeIfAbsent(district, k -> new int[3]);
            s[0]++; // total
            if ("COMPLIANT".equals(e.getStatus())) s[1]++; // compliant
            if ("POTENTIAL_VIOLATIONS".equals(e.getStatus())) s[2]++; // violations
        }

        List<Map<String, Object>> result = new ArrayList<>();
        regionStats.forEach((district, s) -> {
            int rate = s[0] > 0 ? Math.round((s[1] * 100f) / s[0]) : 0;
            result.add(Map.of(
                    "district", district,
                    "state", stateMap.getOrDefault(district, "India"),
                    "inspections", s[0],
                    "compliant", s[1],
                    "violations", s[2],
                    "complianceRate", rate + "%"
            ));
        });
        return ResponseEntity.ok(ApiResponse.ok(result));
    }
}
