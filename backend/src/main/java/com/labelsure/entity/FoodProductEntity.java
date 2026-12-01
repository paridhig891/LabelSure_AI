package com.labelsure.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.Instant;

@Entity
@Table(name = "food_products")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class FoodProductEntity {
    @Id
    @Column(length = 64)
    private String id;

    private String userId; // null for shared catalog, or owner user ID

    @Column(nullable = false)
    private String name;

    private String brand;
    private String category;
    private String claimedNetWeight;

    @Column(columnDefinition = "LONGTEXT")
    private String imageUrl;

    @Column(length = 32)
    private String vegClassification; // veg, non-veg, egg, unknown

    @Column(columnDefinition = "TEXT")
    private String nutritionJson;

    @Column(columnDefinition = "LONGTEXT")
    private String ingredientsJson;

    @Column(columnDefinition = "LONGTEXT")
    private String healthAlertsJson;

    @Column(columnDefinition = "TEXT")
    private String dietaryFlagsJson;

    @Column(columnDefinition = "LONGTEXT")
    private String alternativesJson;

    @Column(columnDefinition = "TEXT")
    private String complianceSummaryJson;

    private Instant createdAt;
}
