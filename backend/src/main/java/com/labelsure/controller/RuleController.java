package com.labelsure.controller;

import com.labelsure.dto.ApiResponse;
import com.labelsure.entity.ComplianceRuleEntity;
import com.labelsure.repository.ComplianceRuleRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/rules")
@RequiredArgsConstructor
public class RuleController {

    private final ComplianceRuleRepository ruleRepository;

    @GetMapping
    public ResponseEntity<ApiResponse<List<ComplianceRuleEntity>>> getRules(
            @RequestParam(required = false) String search,
            @RequestParam(required = false) String severity,
            @RequestParam(required = false) Boolean active) {
        List<ComplianceRuleEntity> all = ruleRepository.findAll();
        List<ComplianceRuleEntity> filtered = all.stream()
                .filter(r -> {
                    if (search != null && !search.isBlank()) {
                        String q = search.toLowerCase();
                        boolean match = r.getRuleId().toLowerCase().contains(q)
                                || r.getName().toLowerCase().contains(q)
                                || r.getStatutoryClause().toLowerCase().contains(q)
                                || r.getField().toLowerCase().contains(q);
                        if (!match) return false;
                    }
                    if (severity != null && !severity.isBlank() && !"ALL".equalsIgnoreCase(severity)) {
                        if (!severity.equalsIgnoreCase(r.getSeverity())) return false;
                    }
                    if (active != null && r.isActive() != active) {
                        return false;
                    }
                    return true;
                })
                .toList();
        return ResponseEntity.ok(ApiResponse.ok(filtered));
    }

    @PostMapping
    @PreAuthorize("hasRole('INSPECTOR')")
    public ResponseEntity<ApiResponse<ComplianceRuleEntity>> createRule(@RequestBody ComplianceRuleEntity rule) {
        if (rule.getRuleId() == null || rule.getRuleId().isBlank()) {
            rule.setRuleId("LMR-" + System.currentTimeMillis() % 10000 + "-CUSTOM");
        }
        ComplianceRuleEntity saved = ruleRepository.save(rule);
        return ResponseEntity.ok(ApiResponse.ok(saved, "Rule registered"));
    }

    @PutMapping("/{ruleId}")
    @PreAuthorize("hasRole('INSPECTOR')")
    public ResponseEntity<ApiResponse<ComplianceRuleEntity>> updateRule(
            @PathVariable String ruleId,
            @RequestBody Map<String, Object> updates) {
        return ruleRepository.findById(ruleId)
                .map(rule -> {
                    if (updates.containsKey("active")) rule.setActive(Boolean.parseBoolean(updates.get("active").toString()));
                    if (updates.containsKey("name")) rule.setName(updates.get("name").toString());
                    if (updates.containsKey("description")) rule.setDescription(updates.get("description").toString());
                    if (updates.containsKey("severity")) rule.setSeverity(updates.get("severity").toString());
                    if (updates.containsKey("statutoryClause")) rule.setStatutoryClause(updates.get("statutoryClause").toString());
                    if (updates.containsKey("penaltyClause")) rule.setPenaltyClause(updates.get("penaltyClause").toString());
                    return ResponseEntity.ok(ApiResponse.ok(ruleRepository.save(rule), "Rule updated"));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{ruleId}")
    @PreAuthorize("hasRole('INSPECTOR')")
    public ResponseEntity<ApiResponse<Void>> deleteRule(@PathVariable String ruleId) {
        if (!ruleRepository.existsById(ruleId)) {
            return ResponseEntity.notFound().build();
        }
        ruleRepository.deleteById(ruleId);
        return ResponseEntity.ok(ApiResponse.ok(null, "Rule deleted"));
    }
}
