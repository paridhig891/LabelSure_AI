package com.labelsure.repository;

import com.labelsure.entity.FoodProductEntity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface FoodProductRepository extends JpaRepository<FoodProductEntity, String> {
    List<FoodProductEntity> findByUserIdIsNullOrUserIdOrderByCreatedAtDesc(String userId);
    List<FoodProductEntity> findAllByOrderByCreatedAtDesc();
}
