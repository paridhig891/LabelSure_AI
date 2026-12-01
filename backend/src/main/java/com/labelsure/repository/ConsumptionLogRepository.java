package com.labelsure.repository;

import com.labelsure.entity.ConsumptionLogEntity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ConsumptionLogRepository extends JpaRepository<ConsumptionLogEntity, String> {
    List<ConsumptionLogEntity> findByUserIdOrderByLoggedAtDesc(String userId);
    void deleteByUserId(String userId);
}
