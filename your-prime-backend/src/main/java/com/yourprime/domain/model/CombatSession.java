package com.yourprime.domain.model;

import jakarta.persistence.*;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;

@Entity
@Table(name = "combat_sessions")
public class CombatSession {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 50)
    private String type;

    @Column(length = 100)
    private String title;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(nullable = false)
    private LocalDate date;

    private LocalTime startTime;

    private LocalTime endTime;

    @Column(nullable = false)
    private Integer durationMinutes;

    @Column(nullable = false)
    private Integer intensity;

    private Integer rounds;

    private Integer roundDurationSeconds;

    private Integer restBetweenRoundsSeconds;

    @Column(length = 100)
    private String opponent;

    @Column(length = 100)
    private String location;

    @Column(columnDefinition = "TEXT")
    private String techniques;

    @Column(columnDefinition = "TEXT")
    private String notes;

    private Integer caloriesBurned;

    private Double heartRateAvg;

    private Double heartRateMax;

    @Column(nullable = false)
    private LocalDateTime createdAt;

    private LocalDateTime updatedAt;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    public CombatSession() {
        this.createdAt = LocalDateTime.now();
    }

    public CombatSession(String type, LocalDate date, Integer durationMinutes, Integer intensity, User user) {
        this();
        this.type = type;
        this.date = date;
        this.durationMinutes = durationMinutes;
        this.intensity = intensity;
        this.user = user;
    }

    public CombatSession(String type, String title, LocalDate date, Integer durationMinutes, Integer intensity,
            User user) {
        this(type, date, durationMinutes, intensity, user);
        this.title = title;
    }

    // Getters and Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getType() {
        return type;
    }

    public void setType(String type) {
        this.type = type;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public LocalDate getDate() {
        return date;
    }

    public void setDate(LocalDate date) {
        this.date = date;
    }

    public LocalTime getStartTime() {
        return startTime;
    }

    public void setStartTime(LocalTime startTime) {
        this.startTime = startTime;
    }

    public LocalTime getEndTime() {
        return endTime;
    }

    public void setEndTime(LocalTime endTime) {
        this.endTime = endTime;
    }

    public Integer getDurationMinutes() {
        return durationMinutes;
    }

    public void setDurationMinutes(Integer durationMinutes) {
        this.durationMinutes = durationMinutes;
    }

    public Integer getIntensity() {
        return intensity;
    }

    public void setIntensity(Integer intensity) {
        this.intensity = intensity;
    }

    public Integer getRounds() {
        return rounds;
    }

    public void setRounds(Integer rounds) {
        this.rounds = rounds;
    }

    public Integer getRoundDurationSeconds() {
        return roundDurationSeconds;
    }

    public void setRoundDurationSeconds(Integer roundDurationSeconds) {
        this.roundDurationSeconds = roundDurationSeconds;
    }

    public Integer getRestBetweenRoundsSeconds() {
        return restBetweenRoundsSeconds;
    }

    public void setRestBetweenRoundsSeconds(Integer restBetweenRoundsSeconds) {
        this.restBetweenRoundsSeconds = restBetweenRoundsSeconds;
    }

    public String getOpponent() {
        return opponent;
    }

    public void setOpponent(String opponent) {
        this.opponent = opponent;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public String getTechniques() {
        return techniques;
    }

    public void setTechniques(String techniques) {
        this.techniques = techniques;
    }

    public String getNotes() {
        return notes;
    }

    public void setNotes(String notes) {
        this.notes = notes;
    }

    public Integer getCaloriesBurned() {
        return caloriesBurned;
    }

    public void setCaloriesBurned(Integer caloriesBurned) {
        this.caloriesBurned = caloriesBurned;
    }

    public Double getHeartRateAvg() {
        return heartRateAvg;
    }

    public void setHeartRateAvg(Double heartRateAvg) {
        this.heartRateAvg = heartRateAvg;
    }

    public Double getHeartRateMax() {
        return heartRateMax;
    }

    public void setHeartRateMax(Double heartRateMax) {
        this.heartRateMax = heartRateMax;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }

    public void setUpdatedAt(LocalDateTime updatedAt) {
        this.updatedAt = updatedAt;
    }

    public User getUser() {
        return user;
    }

    public void setUser(User user) {
        this.user = user;
    }

    public String getIntensityLabel() {
        if (intensity <= 3)
            return "Light";
        if (intensity <= 5)
            return "Moderate";
        if (intensity <= 7)
            return "Hard";
        if (intensity <= 9)
            return "Very Hard";
        return "Maximum";
    }

    public boolean isHighIntensity() {
        return intensity >= 7;
    }

    public int estimateCaloriesBurned(double weightKg) {
        double metValue = switch (type.toLowerCase()) {
            case "boxing" -> 12.0;
            case "kickboxing", "muay thai" -> 10.0;
            case "wrestling" -> 9.0;
            case "jiu-jitsu", "bjj" -> 8.0;
            case "sparring" -> 11.0;
            default -> 8.0;
        };
        double intensityMultiplier = 0.8 + (intensity * 0.04);
        return (int) (metValue * weightKg * (durationMinutes / 60.0) * intensityMultiplier);
    }

    @PreUpdate
    protected void onUpdate() {
        this.updatedAt = LocalDateTime.now();
    }

    @Override
    public String toString() {
        return "CombatSession{" +
                "id=" + id +
                ", type='" + type + '\'' +
                ", date=" + date +
                ", duration=" + durationMinutes +
                ", intensity=" + intensity +
                '}';
    }
}
