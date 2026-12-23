package com.busgo.backend.repository;

import com.busgo.backend.entity.Bus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface BusRepository extends JpaRepository<Bus, Long> {
    List<Bus> findByOperatorId(Long operatorId);
    boolean existsByBusNumberIgnoreCase(String busNumber);
}
