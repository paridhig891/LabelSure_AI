package com.labelsure.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.Instant;

@Entity
@Table(name = "consumption_logs")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ConsumptionLogEntity {
    @Id
    @Column(length = 64)
    private String id;

    @Column(nullable = false, length = 64)
    private String userId;

    private String productId;

    @Column(nullable = false)
    private String productName;

    @Column(nullable = false)
    private String timestamp;

    private double quantityServings;
    private int totalGrams;
    private int calories;
    private double sugar;
    private double fat;
    private double saturatedFat;
    private double protein;
    private int sodium;

    private Instant loggedAt;
}
