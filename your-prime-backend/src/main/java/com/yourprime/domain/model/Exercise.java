package com.yourprime.domain.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "exercises")
public class Exercise {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 100)
    private String name;

    @Column(length = 50)
    private String muscleGroup;

    @Column(length = 50)
    private String category;

    @Column(length = 50)
    private String equipment;

    @Column(columnDefinition = "TEXT")
    private String instructions;

    private Integer orderIndex;

    private Integer targetSets;

    private Integer targetReps;

    private Double targetWeight;

    @Column(columnDefinition = "TEXT")
    private String notes;

    @Column(nullable = false)
    private LocalDateTime createdAt;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "workout_id", nullable = false)
    private Workout workout;

    @OneToMany(mappedBy = "exercise", cascade = CascadeType.ALL, orphanRemoval = true)
    @OrderBy("setNumber ASC")
    private List<SetRecord> setRecords = new ArrayList<>();

    public Exercise() {
        this.createdAt = LocalDateTime.now();
    }

    public Exercise(String name, String muscleGroup, Workout workout) {
        this();
        this.name = name;
        this.muscleGroup = muscleGroup;
        this.workout = workout;
    }

    public Exercise(String name, String muscleGroup, String category, String equipment, Workout workout) {
        this(name, muscleGroup, workout);
        this.category = category;
        this.equipment = equipment;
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

    public String getMuscleGroup() {
        return muscleGroup;
    }

    public void setMuscleGroup(String muscleGroup) {
        this.muscleGroup = muscleGroup;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public String getEquipment() {
        return equipment;
    }

    public void setEquipment(String equipment) {
        this.equipment = equipment;
    }

    public String getInstructions() {
        return instructions;
    }

    public void setInstructions(String instructions) {
        this.instructions = instructions;
    }

    public Integer getOrderIndex() {
        return orderIndex;
    }

    public void setOrderIndex(Integer orderIndex) {
        this.orderIndex = orderIndex;
    }

    public Integer getTargetSets() {
        return targetSets;
    }

    public void setTargetSets(Integer targetSets) {
        this.targetSets = targetSets;
    }

    public Integer getTargetReps() {
        return targetReps;
    }

    public void setTargetReps(Integer targetReps) {
        this.targetReps = targetReps;
    }

    public Double getTargetWeight() {
        return targetWeight;
    }

    public void setTargetWeight(Double targetWeight) {
        this.targetWeight = targetWeight;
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

    public Workout getWorkout() {
        return workout;
    }

    public void setWorkout(Workout workout) {
        this.workout = workout;
    }

    public List<SetRecord> getSetRecords() {
        return setRecords;
    }

    public void setSetRecords(List<SetRecord> setRecords) {
        this.setRecords = setRecords;
    }

    public void addSetRecord(SetRecord setRecord) {
        setRecords.add(setRecord);
        setRecord.setExercise(this);
        if (setRecord.getSetNumber() == null) {
            setRecord.setSetNumber(setRecords.size());
        }
    }

    public void removeSetRecord(SetRecord setRecord) {
        setRecords.remove(setRecord);
        setRecord.setExercise(null);
    }

    public double calculateVolume() {
        return setRecords.stream()
                .mapToDouble(set -> set.getWeight() * set.getReps())
                .sum();
    }

    public double calculateAverageRpe() {
        if (setRecords.isEmpty()) {
            return 0.0;
        }
        return setRecords.stream()
                .filter(set -> set.getRpe() != null)
                .mapToDouble(SetRecord::getRpe)
                .average()
                .orElse(0.0);
    }

    public double getMaxWeight() {
        return setRecords.stream()
                .mapToDouble(SetRecord::getWeight)
                .max()
                .orElse(0.0);
    }

    public int getTotalReps() {
        return setRecords.stream()
                .mapToInt(SetRecord::getReps)
                .sum();
    }

    public int getCompletedSets() {
        return setRecords.size();
    }

    public boolean isComplete() {
        return targetSets != null && setRecords.size() >= targetSets;
    }

    @Override
    public String toString() {
        return "Exercise{" +
                "id=" + id +
                ", name='" + name + '\'' +
                ", muscleGroup='" + muscleGroup + '\'' +
                ", setsCompleted=" + setRecords.size() +
                '}';
    }
}
