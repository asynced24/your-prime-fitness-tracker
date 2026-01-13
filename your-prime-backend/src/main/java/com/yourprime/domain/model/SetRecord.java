package com.yourprime.domain.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "set_records")
public class SetRecord {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private Integer setNumber;

    @Column(nullable = false)
    private Double weight;

    @Column(nullable = false)
    private Integer reps;

    private Double rpe;

    @Column(length = 20)
    private String setType;

    private Integer restSeconds;

    private Double tempo;

    @Column(columnDefinition = "TEXT")
    private String notes;

    private Boolean completed = true;

    @Column(nullable = false)
    private LocalDateTime timestamp;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "exercise_id", nullable = false)
    private Exercise exercise;

    public SetRecord() {
        this.timestamp = LocalDateTime.now();
        this.completed = true;
    }

    public SetRecord(Integer setNumber, Double weight, Integer reps) {
        this();
        this.setNumber = setNumber;
        this.weight = weight;
        this.reps = reps;
    }

    public SetRecord(Integer setNumber, Double weight, Integer reps, Double rpe) {
        this(setNumber, weight, reps);
        this.rpe = rpe;
    }

    public SetRecord(Integer setNumber, Double weight, Integer reps, Double rpe, Exercise exercise) {
        this(setNumber, weight, reps, rpe);
        this.exercise = exercise;
    }

    // Getters and Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Integer getSetNumber() {
        return setNumber;
    }

    public void setSetNumber(Integer setNumber) {
        this.setNumber = setNumber;
    }

    public Double getWeight() {
        return weight;
    }

    public void setWeight(Double weight) {
        this.weight = weight;
    }

    public Integer getReps() {
        return reps;
    }

    public void setReps(Integer reps) {
        this.reps = reps;
    }

    public Double getRpe() {
        return rpe;
    }

    public void setRpe(Double rpe) {
        this.rpe = rpe;
    }

    public String getSetType() {
        return setType;
    }

    public void setSetType(String setType) {
        this.setType = setType;
    }

    public Integer getRestSeconds() {
        return restSeconds;
    }

    public void setRestSeconds(Integer restSeconds) {
        this.restSeconds = restSeconds;
    }

    public Double getTempo() {
        return tempo;
    }

    public void setTempo(Double tempo) {
        this.tempo = tempo;
    }

    public String getNotes() {
        return notes;
    }

    public void setNotes(String notes) {
        this.notes = notes;
    }

    public Boolean getCompleted() {
        return completed;
    }

    public void setCompleted(Boolean completed) {
        this.completed = completed;
    }

    public LocalDateTime getTimestamp() {
        return timestamp;
    }

    public void setTimestamp(LocalDateTime timestamp) {
        this.timestamp = timestamp;
    }

    public Exercise getExercise() {
        return exercise;
    }

    public void setExercise(Exercise exercise) {
        this.exercise = exercise;
    }

    public double calculateVolume() {
        return weight * reps;
    }

    public double calculateOneRepMax() {
        if (reps == 1) {
            return weight;
        }
        return weight * (1 + (reps / 30.0));
    }

    public boolean isHighIntensity() {
        return rpe != null && rpe >= 8.0;
    }

    public boolean isWarmupSet() {
        return "warmup".equalsIgnoreCase(setType);
    }

    public boolean isWorkingSet() {
        return setType == null || "working".equalsIgnoreCase(setType);
    }

    public boolean isDropSet() {
        return "drop".equalsIgnoreCase(setType);
    }

    @Override
    public String toString() {
        return "SetRecord{" +
                "id=" + id +
                ", setNumber=" + setNumber +
                ", weight=" + weight +
                ", reps=" + reps +
                ", rpe=" + rpe +
                '}';
    }
}
