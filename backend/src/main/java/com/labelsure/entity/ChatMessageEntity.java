package com.labelsure.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.Instant;

@Entity
@Table(name = "chat_messages")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ChatMessageEntity {
    @Id
    @Column(length = 64)
    private String id;

    @Column(nullable = false, length = 64)
    private String userId;

    private String productId;

    @Column(nullable = false, length = 16)
    private String sender; // user, assistant

    @Column(columnDefinition = "LONGTEXT", nullable = false)
    private String text;

    private String timestamp;
    private Instant createdAt;
}
