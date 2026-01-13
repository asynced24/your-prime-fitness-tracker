package com.yourprime.domain.model;

import jakarta.persistence.*;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "workouts")
public class Workout {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 100)
    private String name;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(nullable = false)
    private LocalDate date;

    private LocalTime startTime;

    private LocalTime endTime;

    @Column(length = 50)
    private String dayOfWeek;

    @Column(nullable = false)
    private Boolean completed = false;

    @Column(columnDefinition = "TEXT")
    private String notes;

    private Double totalVolume;

    private Double averageRpe;

    @Column(nullable = false)
    private LocalDateTime createdAt;

    private LocalDateTime updatedAt;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "training_program_id")
    private TrainingProgram trainingProgram;

    @OneToMany(mappedBy = "workout", cascade = CascadeType.ALL, orphanRemoval = true)
    @OrderBy("orderIndex ASC")
    private List<Exercise> exercises = new ArrayList<>();

    public Workout() {
        this.createdAt = LocalDateTime.now();
        this.completed = false;
    }

    public Workout(String name, LocalDate date, User user) {
        this();
        this.name = name;
        this.date = date;
        this.user = user;
        this.dayOfWeek = date.getDayOfWeek().toString();
    }

    public Workout(String name, String description, LocalDate date, User user) {
        this(name, date, user);
        this.description = description;
    }

    // Getters and Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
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
        if (date != null) {
            this.dayOfWeek = date.getDayOfWeek().toString();
        }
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

    public String getDayOfWeek() {
        return dayOfWeek;
    }

    public void setDayOfWeek(String dayOfWeek) {
        this.dayOfWeek = dayOfWeek;
    }

    public Boolean getCompleted() {
        return completed;
    }

    public void setCompleted(Boolean completed) {
        this.completed = completed;
    }

    public String getNotes() {
        return notes;
    }

    public void setNotes(String notes) {
        this.notes = notes;
    }

    public Double getTotalVolume() {
        return totalVolume;
    }

    public void setTotalVolume(Double totalVolume) {
        this.totalVolume = totalVolume;
    }

    public Double getAverageRpe() {
        return averageRpe;
    }

    public void setAverageRpe(Double averageRpe) {
        this.averageRpe = averageRpe;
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

    public TrainingProgram getTrainingProgram() {
        return trainingProgram;
    }

    public void setTrainingProgram(TrainingProgram trainingProgram) {
        this.trainingProgram = trainingProgram;
    }

    public List<Exercise> getExercises() {
        return exercises;
    }

    public void setExercises(List<Exercise> exercises) {
        this.exercises = exercises;
    }

    public void addExercise(Exercise exercise) {
        exercises.add(exercise);
        exercise.setWorkout(this);
        if (exercise.getOrderIndex() == null) {
            exercise.setOrderIndex(exercises.size());
        }
    }

    public void removeExercise(Exercise exercise) {
        exercises.remove(exercise);
        exercise.setWorkout(null);
    }

    public double calculateTotalVolume() {
        double volume = exercises.stream()
                .mapToDouble(Exercise::calculateVolume)
                .sum();
        this.totalVolume = volume;
        return volume;
    }

    public double calculateAverageRpe() {
        if (exercises.isEmpty()) {
            return 0.0;
        }
        double avgRpe = exercises.stream()
                .mapToDouble(Exercise::calculateAverageRpe)
                .filter(rpe -> rpe > 0)
                .average()
                .orElse(0.0);
        this.averageRpe = avgRpe;
        return avgRpe;
    }

    public int getDurationMinutes() {
        if (startTime != null && endTime != null) {
            return (int) java.time.Duration.between(startTime, endTime).toMinutes();
        }
        return 0;
    }

    public int getTotalSets() {
        return exercises.stream()
                .mapToInt(e -> e.getSetRecords().size())
                .sum();
    }

    public void complete() {
        this.completed = true;
        this.endTime = LocalTime.now();
        calculateTotalVolume();
        calculateAverageRpe();
    }

    @PreUpdate
    protected void onUpdate() {
        this.updatedAt = LocalDateTime.now();
    }

    @Override
    public String toString() {
        return "Workout{" +
                "id=" + id +
                ", name='" + name + '\'' +
                ", date=" + date +
                ", completed=" + completed +
                ", exerciseCount=" + exercises.size() +
                '}';
    }
}
