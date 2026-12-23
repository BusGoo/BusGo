package com.busgo.backend.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "routes")
public class Route {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(optional = false)
    @JoinColumn(name = "operator_id", nullable = false)
    private OperatorProfile operator;

    @Column(nullable = false)
    private String source;

    @Column(nullable = false)
    private String destination;

    private String intermediateStops;
    private boolean active = true;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public OperatorProfile getOperator() { return operator; }
    public void setOperator(OperatorProfile operator) { this.operator = operator; }

    public String getSource() { return source; }
    public void setSource(String source) { this.source = source; }

    public String getDestination() { return destination; }
    public void setDestination(String destination) { this.destination = destination; }

    public String getIntermediateStops() { return intermediateStops; }
    public void setIntermediateStops(String intermediateStops) { this.intermediateStops = intermediateStops; }

    public boolean isActive() { return active; }
    public void setActive(boolean active) { this.active = active; }
}
