package com.labelsure.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.Instant;

@Entity
@Table(name = "users")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class UserEntity {
    @Id
    @Column(length = 64)
    private String id;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false, unique = true)
    private String email;

    @Column(nullable = false)
    private String password;

    @Column(unique = true)
    private String badgeNumber;

    private String department;
    private String jurisdiction;

    /**
     * Stored as "inspector" or "user" to match frontend UserRole
     */
    @Column(nullable = false, length = 32)
    private String role;

    private String designation;
    private String avatarUrl;

    /**
     * JSON array of dietary preferences, e.g. ["vegetarian","low-sugar"]
     */
    @Column(columnDefinition = "TEXT")
    private String dietaryPreferencesJson;

    private Instant createdAt;
}
