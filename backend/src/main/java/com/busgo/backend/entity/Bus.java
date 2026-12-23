package com.busgo.backend.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "buses")
public class Bus {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(optional = false)
    @JoinColumn(name = "operator_id", nullable = false)
    private OperatorProfile operator;

    @Column(nullable = false, unique = true)
    private String busNumber;

    @Column(nullable = false)
    private String busType;

    @Column(nullable = false)
    private int capacity;

    private String amenities;
    private String blockedSeats = "";
    private boolean active = true;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public OperatorProfile getOperator() { return operator; }
    public void setOperator(OperatorProfile operator) { this.operator = operator; }

    public String getBusNumber() { return busNumber; }
    public void setBusNumber(String busNumber) { this.busNumber = busNumber; }

    public String getBusType() { return busType; }
    public void setBusType(String busType) { this.busType = busType; }

    public int getCapacity() { return capacity; }
    public void setCapacity(int capacity) { this.capacity = capacity; }

    public String getAmenities() { return amenities; }
    public void setAmenities(String amenities) { this.amenities = amenities; }

    public String getBlockedSeats() { return blockedSeats; }
    public void setBlockedSeats(String blockedSeats) { this.blockedSeats = blockedSeats; }

    public boolean isActive() { return active; }
    public void setActive(boolean active) { this.active = active; }
}
