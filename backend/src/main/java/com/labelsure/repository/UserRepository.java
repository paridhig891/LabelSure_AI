package com.labelsure.repository;

import com.labelsure.entity.UserEntity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface UserRepository extends JpaRepository<UserEntity, String> {
    Optional<UserEntity> findByEmailIgnoreCase(String email);
    Optional<UserEntity> findByBadgeNumberIgnoreCase(String badgeNumber);
    boolean existsByEmailIgnoreCase(String email);
    boolean existsByBadgeNumberIgnoreCase(String badgeNumber);
}
