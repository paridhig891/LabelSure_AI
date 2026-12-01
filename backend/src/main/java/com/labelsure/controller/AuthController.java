package com.labelsure.controller;

import com.labelsure.dto.ApiResponse;
import com.labelsure.entity.UserEntity;
import com.labelsure.repository.UserRepository;
import com.labelsure.security.JwtService;
import com.labelsure.util.JsonHelper;
import lombok.Data;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.time.Instant;
import java.util.*;

@RestController
@RequestMapping("/api/v1/auth")
@RequiredArgsConstructor
public class AuthController {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final JsonHelper jsonHelper;

    @PostMapping("/login")
    public ResponseEntity<ApiResponse<Map<String, Object>>> login(@RequestBody LoginRequest request) {
        if (request.getIdentifier() == null || request.getIdentifier().isBlank()
                || request.getPassword() == null || request.getPassword().isBlank()) {
            return ResponseEntity.badRequest().body(ApiResponse.fail("Identifier and password are required."));
        }

        String id = request.getIdentifier().trim();
        Optional<UserEntity> found = userRepository.findByEmailIgnoreCase(id)
                .or(() -> userRepository.findByBadgeNumberIgnoreCase(id));

        if (found.isEmpty() || !passwordEncoder.matches(request.getPassword(), found.get().getPassword())) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(ApiResponse.fail("Invalid credentials. Please check your badge/email and password."));
        }

        UserEntity user = found.get();
        String token = jwtService.generateToken(user.getId(), user.getEmail(), user.getRole());

        return ResponseEntity.ok(ApiResponse.ok(Map.of(
                "token", token,
                "user", toUserDto(user)
        ), "Login successful"));
    }

    @PostMapping("/register")
    public ResponseEntity<ApiResponse<Map<String, Object>>> register(@RequestBody RegisterRequest request) {
        if (request.getEmail() == null || request.getEmail().isBlank()
                || request.getPassword() == null || request.getPassword().length() < 6
                || request.getName() == null || request.getName().isBlank()) {
            return ResponseEntity.badRequest().body(ApiResponse.fail("Name, valid email, and password (min 6 chars) are required."));
        }

        if (userRepository.existsByEmailIgnoreCase(request.getEmail().trim())) {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body(ApiResponse.fail("An account with this email already exists."));
        }

        String role = "inspector".equalsIgnoreCase(request.getRole()) ? "inspector" : "user";
        String badge = request.getBadgeNumber() != null && !request.getBadgeNumber().isBlank()
                ? request.getBadgeNumber().trim().toUpperCase()
                : (role.equals("inspector")
                    ? "LMO-IN-" + (100 + new Random().nextInt(900))
                    : "CITIZEN-" + (1000 + new Random().nextInt(9000)));

        if (userRepository.existsByBadgeNumberIgnoreCase(badge)) {
            return ResponseEntity.status(HttpStatus.CONFLICT)
                    .body(ApiResponse.fail("This badge number is already registered."));
        }

        UserEntity user = UserEntity.builder()
                .id("USR-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase())
                .name(request.getName().trim())
                .email(request.getEmail().trim().toLowerCase())
                .password(passwordEncoder.encode(request.getPassword()))
                .badgeNumber(badge)
                .department(request.getDepartment() != null && !request.getDepartment().isBlank()
                        ? request.getDepartment()
                        : (role.equals("inspector") ? "Legal Metrology Enforcement Directorate" : "Consumer Health & Nutrition Portal"))
                .jurisdiction(request.getJurisdiction() != null && !request.getJurisdiction().isBlank()
                        ? request.getJurisdiction()
                        : (role.equals("inspector") ? "Regional Surveillance Division" : "National Citizen Portal"))
                .role(role)
                .designation(request.getDesignation() != null && !request.getDesignation().isBlank()
                        ? request.getDesignation()
                        : (role.equals("inspector") ? "Legal Metrology Officer" : "Consumer / Citizen User"))
                .dietaryPreferencesJson(jsonHelper.toJson(
                        request.getDietaryPreferences() != null ? request.getDietaryPreferences() : List.of("vegetarian")
                ))
                .createdAt(Instant.now())
                .build();

        userRepository.save(user);
        String token = jwtService.generateToken(user.getId(), user.getEmail(), user.getRole());

        return ResponseEntity.status(HttpStatus.CREATED).body(ApiResponse.ok(Map.of(
                "token", token,
                "user", toUserDto(user)
        ), "Registration successful"));
    }

    @GetMapping("/me")
    public ResponseEntity<ApiResponse<Map<String, Object>>> me(@AuthenticationPrincipal UserEntity user) {
        if (user == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(ApiResponse.fail("Not authenticated"));
        }
        return ResponseEntity.ok(ApiResponse.ok(toUserDto(user)));
    }

    @PutMapping("/profile")
    public ResponseEntity<ApiResponse<Map<String, Object>>> updateProfile(
            @AuthenticationPrincipal UserEntity user,
            @RequestBody ProfileUpdateRequest updates) {
        if (user == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(ApiResponse.fail("Not authenticated"));
        }
        if (updates.getName() != null && !updates.getName().isBlank()) user.setName(updates.getName().trim());
        if (updates.getDepartment() != null) user.setDepartment(updates.getDepartment());
        if (updates.getJurisdiction() != null) user.setJurisdiction(updates.getJurisdiction());
        if (updates.getDesignation() != null) user.setDesignation(updates.getDesignation());
        if (updates.getDietaryPreferences() != null) {
            user.setDietaryPreferencesJson(jsonHelper.toJson(updates.getDietaryPreferences()));
        }
        userRepository.save(user);
        return ResponseEntity.ok(ApiResponse.ok(toUserDto(user), "Profile updated"));
    }

    private Map<String, Object> toUserDto(UserEntity u) {
        String normalizedRole = "inspector".equalsIgnoreCase(u.getRole()) ? "inspector" : "user";
        Map<String, Object> dto = new LinkedHashMap<>();
        dto.put("id", u.getId());
        dto.put("name", u.getName());
        dto.put("badgeNumber", u.getBadgeNumber());
        dto.put("department", u.getDepartment());
        dto.put("jurisdiction", u.getJurisdiction());
        dto.put("role", normalizedRole);
        dto.put("email", u.getEmail());
        dto.put("designation", u.getDesignation());
        dto.put("avatarUrl", u.getAvatarUrl());
        dto.put("dietaryPreferences", jsonHelper.toStringList(u.getDietaryPreferencesJson()));
        return dto;
    }

    @Data
    public static class LoginRequest {
        private String identifier;
        private String password;
    }

    @Data
    public static class RegisterRequest {
        private String name;
        private String email;
        private String password;
        private String role;
        private String badgeNumber;
        private String department;
        private String jurisdiction;
        private String designation;
        private List<String> dietaryPreferences;
    }

    @Data
    public static class ProfileUpdateRequest {
        private String name;
        private String department;
        private String jurisdiction;
        private String designation;
        private List<String> dietaryPreferences;
    }
}
