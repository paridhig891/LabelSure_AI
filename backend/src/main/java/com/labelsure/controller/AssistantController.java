package com.labelsure.controller;

import com.labelsure.dto.ApiResponse;
import com.labelsure.entity.ChatMessageEntity;
import com.labelsure.entity.FoodProductEntity;
import com.labelsure.entity.UserEntity;
import com.labelsure.repository.ChatMessageRepository;
import com.labelsure.repository.FoodProductRepository;
import com.labelsure.service.GeminiService;
import lombok.Data;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.time.Instant;
import java.time.LocalTime;
import java.time.format.DateTimeFormatter;
import java.util.*;

@RestController
@RequestMapping("/api/v1/assistant")
@RequiredArgsConstructor
public class AssistantController {

    private final ChatMessageRepository chatRepository;
    private final FoodProductRepository productRepository;
    private final ProductController productController;
    private final GeminiService geminiService;

    @GetMapping("/history")
    public ResponseEntity<ApiResponse<List<ChatMessageEntity>>> getHistory(@AuthenticationPrincipal UserEntity user) {
        if (user == null) return ResponseEntity.ok(ApiResponse.ok(List.of()));
        return ResponseEntity.ok(ApiResponse.ok(chatRepository.findByUserIdOrderByCreatedAtAsc(user.getId())));
    }

    @PostMapping("/chat")
    public ResponseEntity<ApiResponse<ChatMessageEntity>> chat(
            @AuthenticationPrincipal UserEntity user,
            @RequestBody ChatRequest request) {
        if (request.getMessage() == null || request.getMessage().isBlank()) {
            return ResponseEntity.badRequest().body(ApiResponse.fail("Message cannot be empty."));
        }

        String userId = user != null ? user.getId() : "ANON";
        String nowStr = LocalTime.now().format(DateTimeFormatter.ofPattern("hh:mm a"));

        ChatMessageEntity userMsg = ChatMessageEntity.builder()
                .id("MSG-" + UUID.randomUUID().toString().substring(0, 8))
                .userId(userId)
                .productId(request.getProductId())
                .sender("user")
                .text(request.getMessage().trim())
                .timestamp(nowStr)
                .createdAt(Instant.now())
                .build();
        chatRepository.save(userMsg);

        Map<String, Object> productContext = Collections.emptyMap();
        if (request.getProductId() != null && !request.getProductId().isBlank()) {
            Optional<FoodProductEntity> prod = productRepository.findById(request.getProductId());
            if (prod.isPresent()) {
                productContext = productController.toDto(prod.get());
            }
        }

        List<ChatMessageEntity> history = chatRepository.findByUserIdOrderByCreatedAtAsc(userId);
        String reply;
        try {
            reply = geminiService.chatWithFoodAssistant(request.getMessage().trim(), productContext, history);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_GATEWAY)
                    .body(ApiResponse.fail("AI Assistant error: " + e.getMessage()));
        }

        ChatMessageEntity aiMsg = ChatMessageEntity.builder()
                .id("AI-" + UUID.randomUUID().toString().substring(0, 8))
                .userId(userId)
                .productId(request.getProductId())
                .sender("assistant")
                .text(reply)
                .timestamp(LocalTime.now().format(DateTimeFormatter.ofPattern("hh:mm a")))
                .createdAt(Instant.now().plusMillis(10))
                .build();
        chatRepository.save(aiMsg);

        return ResponseEntity.ok(ApiResponse.ok(aiMsg));
    }

    @Data
    public static class ChatRequest {
        private String message;
        private String productId;
    }
}
