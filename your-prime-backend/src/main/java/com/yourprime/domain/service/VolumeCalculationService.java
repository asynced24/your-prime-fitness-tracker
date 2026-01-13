package com.yourprime.domain.service;

import com.yourprime.domain.model.Exercise;
import com.yourprime.domain.model.SetRecord;
import com.yourprime.domain.model.Workout;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class VolumeCalculationService {

    public double calculateSetVolume(SetRecord set) {
        if (set == null || set.getWeight() == null || set.getReps() == null) {
            return 0.0;
        }
        return set.getWeight() * set.getReps();
    }

    public double calculateExerciseVolume(Exercise exercise) {
        if (exercise == null || exercise.getSetRecords() == null) {
            return 0.0;
        }
        return exercise.getSetRecords().stream()
                .mapToDouble(this::calculateSetVolume)
                .sum();
    }

    public double calculateWorkoutVolume(Workout workout) {
        if (workout == null || workout.getExercises() == null) {
            return 0.0;
        }
        return workout.getExercises().stream()
                .mapToDouble(this::calculateExerciseVolume)
                .sum();
    }

    public double calculateTotalVolume(List<Workout> workouts) {
        if (workouts == null || workouts.isEmpty()) {
            return 0.0;
        }
        return workouts.stream()
                .mapToDouble(this::calculateWorkoutVolume)
                .sum();
    }

    public Map<String, Double> calculateVolumeByMuscleGroup(List<Workout> workouts) {
        return workouts.stream()
                .flatMap(w -> w.getExercises().stream())
                .filter(e -> e.getMuscleGroup() != null)
                .collect(Collectors.groupingBy(
                        Exercise::getMuscleGroup,
                        Collectors.summingDouble(this::calculateExerciseVolume)));
    }

    public Map<String, Double> calculateVolumeByExercise(Workout workout) {
        return workout.getExercises().stream()
                .collect(Collectors.toMap(
                        Exercise::getName,
                        this::calculateExerciseVolume,
                        Double::sum));
    }

    public int calculateTotalSets(List<Workout> workouts) {
        return workouts.stream()
                .flatMap(w -> w.getExercises().stream())
                .mapToInt(e -> e.getSetRecords().size())
                .sum();
    }

    public int calculateTotalReps(List<Workout> workouts) {
        return workouts.stream()
                .flatMap(w -> w.getExercises().stream())
                .flatMap(e -> e.getSetRecords().stream())
                .mapToInt(SetRecord::getReps)
                .sum();
    }

    public double calculateRelativeVolume(double currentVolume, double previousVolume) {
        if (previousVolume == 0) {
            return 0.0;
        }
        return ((currentVolume - previousVolume) / previousVolume) * 100;
    }
}
