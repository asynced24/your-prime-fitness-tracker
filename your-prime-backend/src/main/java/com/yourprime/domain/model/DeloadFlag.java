package com.yourprime.domain.model;

import jakarta.persistence.*;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "deload_flags")
public class DeloadFlag {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private Boolean triggered = false;

    @Column(nullable = false, length = 100)
    private String reason;

    @Column(columnDefinition = "TEXT")
    private String recommendedAction;

    @Column(nullable = false)
    private LocalDate flagDate;

    private Double currentAverageRpe;

    private Double rpeThreshold;

    private Double currentVolume;

    private Double volumeThreshold;

    private Integer consecutiveHighRpeDays;

    @Column(length = 20)
    private String severity;

    private Boolean acknowledged = false;

    private LocalDateTime acknowledgedAt;

    @Column(columnDefinition = "TEXT")
    private String notes;

    @Column(nullable = false)
    private LocalDateTime createdAt;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    public DeloadFlag() {
        this.createdAt = LocalDateTime.now();
        this.triggered = false;
        this.acknowledged = false;
    }

    public DeloadFlag(String reason, LocalDate flagDate, User user) {
        this();
        this.triggered = true;
        this.reason = reason;
        this.flagDate = flagDate;
        this.user = user;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Boolean getTriggered() {
        return triggered;
    }

    public void setTriggered(Boolean triggered) {
        this.triggered = triggered;
    }

    public String getReason() {
        return reason;
    }

    public void setReason(String reason) {
        this.reason = reason;
    }

    public String getRecommendedAction() {
        return recommendedAction;
    }

    public void setRecommendedAction(String action) {
        this.recommendedAction = action;
    }

    public LocalDate getFlagDate() {
        return flagDate;
    }

    public void setFlagDate(LocalDate flagDate) {
        this.flagDate = flagDate;
    }

    public Double getCurrentAverageRpe() {
        return currentAverageRpe;
    }

    public void setCurrentAverageRpe(Double rpe) {
        this.currentAverageRpe = rpe;
    }

    public Double getRpeThreshold() {
        return rpeThreshold;
    }

    public void setRpeThreshold(Double threshold) {
        this.rpeThreshold = threshold;
    }

    public Double getCurrentVolume() {
        return currentVolume;
    }

    public void setCurrentVolume(Double volume) {
        this.currentVolume = volume;
    }

    public Double getVolumeThreshold() {
        return volumeThreshold;
    }

    public void setVolumeThreshold(Double threshold) {
        this.volumeThreshold = threshold;
    }

    public Integer getConsecutiveHighRpeDays() {
        return consecutiveHighRpeDays;
    }

    public void setConsecutiveHighRpeDays(Integer days) {
        this.consecutiveHighRpeDays = days;
    }

    public String getSeverity() {
        return severity;
    }

    public void setSeverity(String severity) {
        this.severity = severity;
    }

    public Boolean getAcknowledged() {
        return acknowledged;
    }

    public void setAcknowledged(Boolean acknowledged) {
        this.acknowledged = acknowledged;
    }

    public LocalDateTime getAcknowledgedAt() {
        return acknowledgedAt;
    }

    public void setAcknowledgedAt(LocalDateTime at) {
        this.acknowledgedAt = at;
    }

    public String getNotes() {
        return notes;
    }

    public void setNotes(String notes) {
        this.notes = notes;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public User getUser() {
        return user;
    }

    public void setUser(User user) {
        this.user = user;
    }

    public void acknowledge() {
        this.acknowledged = true;
        this.acknowledgedAt = LocalDateTime.now();
    }

    public boolean isCritical() {
        return "critical".equalsIgnoreCase(severity);
    }

    public boolean isWarning() {
        return "warning".equalsIgnoreCase(severity);
    }
}
