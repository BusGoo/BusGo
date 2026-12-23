package com.busgo.backend.repository;

import com.busgo.backend.entity.OperatorProfile;
import com.busgo.backend.enums.VerificationStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface OperatorProfileRepository extends JpaRepository<OperatorProfile, Long> {
    Optional<OperatorProfile> findByUserId(Long userId);
    long countByVerificationStatus(VerificationStatus status);
}
