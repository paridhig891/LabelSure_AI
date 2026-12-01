package com.labelsure.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "inspections")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class InspectionEntity {
    @Id
    @Column(length = 64)
    private String id;

    @Column(nullable = false)
    private String inspectionDate;

    @Column(columnDefinition = "TEXT", nullable = false)
    private String productJson;

    @Column(columnDefinition = "LONGTEXT")
    private String imageUrl;

    @Column(columnDefinition = "LONGTEXT")
    private String rearImageUrl;

    @Column(columnDefinition = "LONGTEXT")
    private String sideImageUrl;

    private String imageDimensionsJson;

    @Column(nullable = false)
    private String inspectorId;

    @Column(nullable = false)
    private String inspectorName;

    @Column(nullable = false, length = 32)
    private String status; // COMPLIANT, POTENTIAL_VIOLATIONS, REQUIRES_REVIEW

    private int overallScore;

    @Column(columnDefinition = "TEXT")
    private String scoreBreakdownJson;

    @Column(columnDefinition = "LONGTEXT")
    private String declarationsJson;

    @Column(columnDefinition = "LONGTEXT")
    private String violationsJson;

    @Column(columnDefinition = "TEXT")
    private String inspectorReviewJson;

    private String ruleEngineVersion;
    private long processingTimeMs;
}
