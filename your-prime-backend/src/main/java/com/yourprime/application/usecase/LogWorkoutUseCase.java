package com.yourprime.application.usecase;

import com.yourprime.domain.model.Exercise;
import com.yourprime.domain.model.SetRecord;
import com.yourprime.domain.model.User;
import com.yourprime.domain.model.Workout;
import com.yourprime.domain.service.VolumeCalculationService;
import com.yourprime.domain.service.RPEAveragingService;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;

@Service
public class LogWorkoutUseCase {

    private final VolumeCalculationService volumeCalculationService;
    private final RPEAveragingService rpeAveragingService;

    public LogWorkoutUseCase(VolumeCalculationService volumeCalculationService,
            RPEAveragingService rpeAveragingService) {
        this.volumeCalculationService = volumeCalculationService;
        this.rpeAveragingService = rpeAveragingService;
    }

    public Workout createWorkout(String name, String description, LocalDate date, User user) {
        Workout workout = new Workout(name, description, date, user);
        workout.setStartTime(LocalTime.now());
        return workout;
    }

    public Exercise addExerciseToWorkout(Workout workout, String exerciseName,
            String muscleGroup, String category) {
        Exercise exercise = new Exercise(exerciseName, muscleGroup, workout);
        exercise.setCategory(category);
        exercise.setOrderIndex(workout.getExercises().size() + 1);
        workout.addExercise(exercise);
        return exercise;
    }

    public SetRecord logSet(Exercise exercise, double weight, int reps, Double rpe) {
        int setNumber = exercise.getSetRecords().size() + 1;
        SetRecord set = new SetRecord(setNumber, weight, reps, rpe, exercise);
        exercise.addSetRecord(set);
        return set;
    }

    public void completeWorkout(Workout workout) {
        workout.setEndTime(LocalTime.now());
        workout.setCompleted(true);

        double totalVolume = volumeCalculationService.calculateWorkoutVolume(workout);
        workout.setTotalVolume(totalVolume);

        double averageRpe = rpeAveragingService.calculateAverageRpeForWorkout(workout);
        workout.setAverageRpe(averageRpe);
    }

    public Workout updateWorkoutNotes(Workout workout, String notes) {
        workout.setNotes(notes);
        return workout;
    }

    public void removeExercise(Workout workout, Exercise exercise) {
        workout.removeExercise(exercise);
        reorderExercises(workout);
    }

    public void removeSet(Exercise exercise, SetRecord set) {
        exercise.removeSetRecord(set);
        reorderSets(exercise);
    }

    private void reorderExercises(Workout workout) {
        List<Exercise> exercises = workout.getExercises();
        for (int i = 0; i < exercises.size(); i++) {
            exercises.get(i).setOrderIndex(i + 1);
        }
    }

    private void reorderSets(Exercise exercise) {
        List<SetRecord> sets = exercise.getSetRecords();
        for (int i = 0; i < sets.size(); i++) {
            sets.get(i).setSetNumber(i + 1);
        }
    }

    public WorkoutSummary getWorkoutSummary(Workout workout) {
        return new WorkoutSummary(
                workout.getId(),
                workout.getName(),
                workout.getExercises().size(),
                workout.getTotalSets(),
                volumeCalculationService.calculateWorkoutVolume(workout),
                rpeAveragingService.calculateAverageRpeForWorkout(workout),
                workout.getDurationMinutes());
    }

    public record WorkoutSummary(
            Long workoutId,
            String workoutName,
            int exerciseCount,
            int totalSets,
            double totalVolume,
            double averageRpe,
            int durationMinutes) {
    }
}
