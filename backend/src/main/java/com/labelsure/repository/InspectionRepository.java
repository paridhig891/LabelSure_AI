package com.labelsure.repository;

import com.labelsure.entity.InspectionEntity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface InspectionRepository extends JpaRepository<InspectionEntity, String> {
    List<InspectionEntity> findAllByOrderByInspectionDateDesc();
}
