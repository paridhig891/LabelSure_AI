package com.labelsure.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "compliance_rules")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ComplianceRuleEntity {
    @Id
    @Column(length = 64)
    private String ruleId;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false)
    private String statutoryClause;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(nullable = false)
    private String field;

    private String applicability;

    @Column(nullable = false, length = 16)
    private String severity; // HIGH, MEDIUM, LOW

    private String effectiveFrom;
    private String effectiveUntil;
    private String source;

    @Column(nullable = false)
    private boolean active;

    private String version;
    private String penaltyClause;
}
