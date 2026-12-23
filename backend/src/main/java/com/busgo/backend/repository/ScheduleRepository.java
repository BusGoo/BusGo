package com.busgo.backend.repository;

import com.busgo.backend.entity.Schedule;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface ScheduleRepository extends JpaRepository<Schedule, Long> {
    List<Schedule> findByBusOperatorId(Long operatorId);

    @Query("""
            SELECT s FROM Schedule s
            WHERE s.active = true
              AND s.bus.active = true
              AND s.route.active = true
              AND (:source IS NULL OR LOWER(s.route.source) LIKE LOWER(CONCAT('%', :source, '%')))
              AND (:destination IS NULL OR LOWER(s.route.destination) LIKE LOWER(CONCAT('%', :destination, '%')))
            """)
    List<Schedule> searchActiveTrips(
            @Param("source") String source,
            @Param("destination") String destination
    );
}
