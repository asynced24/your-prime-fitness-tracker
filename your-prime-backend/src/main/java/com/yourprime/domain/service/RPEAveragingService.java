package com.yourprime.domain.service;

import com.yourprime.domain.model.Exercise;
import com.yourprime.domain.model.SetRecord;
import com.yourprime.domain.model.Workout;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class RPEAveragingService {

    public double calculateAverageRpeForSet(List<SetRecord> sets) {
        if (sets == null || sets.isEmpty()) {
            return 0.0;
        }
        return sets.stream()
                .filter(set -> set.getRpe() != null)
                .mapToDouble(SetRecord::getRpe)
                .average()
                .orElse(0.0);
    }

    public double calculateAverageRpeForExercise(Exercise exercise) {
        if (exercise == null || exercise.getSetRecords() == null) {
            return 0.0;
        }
        return calculateAverageRpeForSet(exercise.getSetRecords());
    }

    public double calculateAverageRpeForWorkout(Workout workout) {
        if (workout == null || workout.getExercises() == null) {
            return 0.0;
        }
        List<Double> rpeValues = workout.getExercises().stream()
                .flatMap(e -> e.getSetRecords().stream())
                .filter(s -> s.getRpe() != null)
                .map(SetRecord::getRpe)
                .toList();

        if (rpeValues.isEmpty()) {
            return 0.0;
        }
        return rpeValues.stream().mapToDouble(Double::doubleValue).average().orElse(0.0);
    }

    public double calculateAverageRpeForWorkouts(List<Workout> workouts) {
        if (workouts == null || workouts.isEmpty()) {
            return 0.0;
        }
        List<Double> allRpe = workouts.stream()
                .flatMap(w -> w.getExercises().stream())
                .flatMap(e -> e.getSetRecords().stream())
                .filter(s -> s.getRpe() != null)
                .map(SetRecord::getRpe)
                .toList();

        if (allRpe.isEmpty()) {
            return 0.0;
        }
        return allRpe.stream().mapToDouble(Double::doubleValue).average().orElse(0.0);
    }

    public double calculateWeightedAverageRpe(Workout workout) {
        if (workout == null || workout.getExercises() == null) {
            return 0.0;
        }
        double totalWeightedRpe = 0.0;
        double totalVolume = 0.0;

        for (Exercise exercise : workout.getExercises()) {
            for (SetRecord set : exercise.getSetRecords()) {
                if (set.getRpe() != null) {
                    double volume = set.getWeight() * set.getReps();
                    totalWeightedRpe += set.getRpe() * volume;
                    totalVolume += volume;
                }
            }
        }
        return totalVolume > 0 ? totalWeightedRpe / totalVolume : 0.0;
    }

    public double getMaxRpe(Workout workout) {
        return workout.getExercises().stream()
                .flatMap(e -> e.getSetRecords().stream())
                .filter(s -> s.getRpe() != null)
                .mapToDouble(SetRecord::getRpe)
                .max()
                .orElse(0.0);
    }

    public long countHighRpeSets(Workout workout, double threshold) {
        return workout.getExercises().stream()
                .flatMap(e -> e.getSetRecords().stream())
                .filter(s -> s.getRpe() != null && s.getRpe() >= threshold)
                .count();
    }
}
