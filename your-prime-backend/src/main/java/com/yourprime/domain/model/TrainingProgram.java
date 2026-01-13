package com.yourprime.domain.model;

import jakarta.persistence.*;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "training_programs")
public class TrainingProgram {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 100)
    private String name;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(length = 50)
    private String type;

    private Integer durationWeeks;

    private LocalDate startDate;

    private LocalDate endDate;

    @Column(nullable = false)
    private Boolean active = true;

    @Column(nullable = false)
    private LocalDateTime createdAt;

    private LocalDateTime updatedAt;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @OneToMany(mappedBy = "trainingProgram", cascade = CascadeType.ALL, orphanRemoval = true)
    @OrderBy("date ASC")
    private List<Workout> workouts = new ArrayList<>();

    public TrainingProgram() {
        this.createdAt = LocalDateTime.now();
        this.active = true;
    }

    public TrainingProgram(String name, String description, User user) {
        this();
        this.name = name;
        this.description = description;
        this.user = user;
    }

    public TrainingProgram(String name, String description, String type, Integer durationWeeks, User user) {
        this(name, description, user);
        this.type = type;
        this.durationWeeks = durationWeeks;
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

    public String getType() {
        return type;
    }

    public void setType(String type) {
        this.type = type;
    }

    public Integer getDurationWeeks() {
        return durationWeeks;
    }

    public void setDurationWeeks(Integer durationWeeks) {
        this.durationWeeks = durationWeeks;
    }

    public LocalDate getStartDate() {
        return startDate;
    }

    public void setStartDate(LocalDate startDate) {
        this.startDate = startDate;
    }

    public LocalDate getEndDate() {
        return endDate;
    }

    public void setEndDate(LocalDate endDate) {
        this.endDate = endDate;
    }

    public Boolean getActive() {
        return active;
    }

    public void setActive(Boolean active) {
        this.active = active;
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

    public List<Workout> getWorkouts() {
        return workouts;
    }

    public void setWorkouts(List<Workout> workouts) {
        this.workouts = workouts;
    }

    public void addWorkout(Workout workout) {
        workouts.add(workout);
        workout.setTrainingProgram(this);
    }

    public void removeWorkout(Workout workout) {
        workouts.remove(workout);
        workout.setTrainingProgram(null);
    }

    public int getTotalWorkouts() {
        return workouts.size();
    }

    public long getCompletedWorkouts() {
        return workouts.stream()
                .filter(Workout::getCompleted)
                .count();
    }

    public double getCompletionPercentage() {
        if (workouts.isEmpty()) {
            return 0.0;
        }
        return (double) getCompletedWorkouts() / getTotalWorkouts() * 100;
    }

    public boolean isInProgress() {
        LocalDate today = LocalDate.now();
        if (startDate == null) {
            return active;
        }
        if (endDate == null) {
            return active && !today.isBefore(startDate);
        }
        return active && !today.isBefore(startDate) && !today.isAfter(endDate);
    }

    @PreUpdate
    protected void onUpdate() {
        this.updatedAt = LocalDateTime.now();
    }

    @Override
    public String toString() {
        return "TrainingProgram{" +
                "id=" + id +
                ", name='" + name + '\'' +
                ", type='" + type + '\'' +
                ", durationWeeks=" + durationWeeks +
                ", active=" + active +
                ", startDate=" + startDate +
                ", endDate=" + endDate +
                '}';
    }
}
