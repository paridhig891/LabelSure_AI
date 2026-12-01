package com.labelsure.controller;

import com.labelsure.dto.ApiResponse;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import javax.sql.DataSource;
import java.sql.Connection;
import java.util.Map;

@RestController
@RequestMapping("/api/v1")
public class HealthController {

    private final DataSource dataSource;

    @Value("${labelsure.gemini.api-key:}")
    private String geminiApiKey;

    @Value("${labelsure.gemini.model:gemini-2.5-flash}")
    private String geminiModel;

    public HealthController(DataSource dataSource) {
        this.dataSource = dataSource;
    }

    @GetMapping("/health")
    public ResponseEntity<ApiResponse<Map<String, Object>>> health() {
        boolean dbUp = false;
        try (Connection conn = dataSource.getConnection()) {
            dbUp = conn.isValid(2);
        } catch (Exception ignored) {
        }

        boolean geminiConfigured = geminiApiKey != null
                && !geminiApiKey.isBlank()
                && !geminiApiKey.contains("YOUR_GEMINI_API_KEY");

        return ResponseEntity.ok(ApiResponse.ok(Map.of(
                "status", dbUp ? "UP" : "DEGRADED",
                "database", dbUp ? "CONNECTED" : "DISCONNECTED",
                "geminiConfigured", geminiConfigured,
                "geminiModel", geminiModel,
                "service", "LabelSure AI Backend (SIH26034)"
        )));
    }
}
