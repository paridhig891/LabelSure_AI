package com.labelsure.repository;

import com.labelsure.entity.ChatMessageEntity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ChatMessageRepository extends JpaRepository<ChatMessageEntity, String> {
    List<ChatMessageEntity> findByUserIdOrderByCreatedAtAsc(String userId);
}
