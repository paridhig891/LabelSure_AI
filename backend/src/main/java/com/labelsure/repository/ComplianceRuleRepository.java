package com.labelsure.repository;

import com.labelsure.entity.ComplianceRuleEntity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ComplianceRuleRepository extends JpaRepository<ComplianceRuleEntity, String> {
    List<ComplianceRuleEntity> findByActiveTrue();
}
