package com.yourprime.controller;

import com.yourprime.application.usecase.LogWorkoutUseCase;
import com.yourprime.domain.model.Exercise;
import com.yourprime.domain.model.SetRecord;
import com.yourprime.domain.model.Workout;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.ArrayList;
import java.util.List;

@RestController
@RequestMapping("/api/workouts")
@CrossOrigin(origins = "*")
public class WorkoutController {

    private final LogWorkoutUseCase logWorkoutUseCase;
    private final List<Workout> workoutStore = new ArrayList<>();

    public WorkoutController(LogWorkoutUseCase logWorkoutUseCase) {
        this.logWorkoutUseCase = logWorkoutUseCase;
        initMockData();
    }

    private void initMockData() {
        Workout w1 = getWorkoutMock(1L, "Push Day", LocalDate.now(), true);
        Workout w2 = getWorkoutMock(2L, "Pull Day", LocalDate.now().minusDays(1), true);
        Workout w3 = getWorkoutMock(3L, "Leg Day", LocalDate.now().plusDays(1), false);
        workoutStore.add(w1);
        workoutStore.add(w2);
        workoutStore.add(w3);
    }

    private Workout getWorkoutMock(Long id, String name, LocalDate date, boolean completed) {
        Workout workout = new Workout();
        workout.setId(id);
        workout.setName(name);
        workout.setDate(date);
        workout.setCompleted(completed);
        workout.setStartTime(LocalTime.of(9, 0));
        if (completed)
            workout.setEndTime(LocalTime.of(10, 30));
        workout.setTotalVolume(15000.0 + (id * 1000));
        workout.setAverageRpe(7.5 + (id * 0.2));

        Exercise ex1 = new Exercise();
        ex1.setId(id * 10);
        ex1.setName(id == 1L ? "Bench Press" : id == 2L ? "Barbell Row" : "Squat");
        ex1.setMuscleGroup(id == 1L ? "Chest" : id == 2L ? "Back" : "Legs");
        ex1.setOrderIndex(1);

        SetRecord s1 = new SetRecord(1, 100.0, 10, 7.0);
        SetRecord s2 = new SetRecord(2, 105.0, 8, 8.0);
        SetRecord s3 = new SetRecord(3, 110.0, 6, 8.5);
        ex1.getSetRecords().addAll(List.of(s1, s2, s3));
        workout.getExercises().add(ex1);

        return workout;
    }

    @GetMapping
    public ResponseEntity<List<WorkoutResponse>> getAllWorkouts() {
        List<WorkoutResponse> responses = workoutStore.stream()
                .map(this::toResponse)
                .toList();
        return ResponseEntity.ok(responses);
    }

    @GetMapping("/{id}")
    public ResponseEntity<WorkoutResponse> getWorkout(@PathVariable Long id) {
        return workoutStore.stream()
                .filter(w -> w.getId().equals(id))
                .findFirst()
                .map(w -> ResponseEntity.ok(toResponse(w)))
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/today")
    public ResponseEntity<List<WorkoutResponse>> getTodayWorkouts() {
        LocalDate today = LocalDate.now();
        List<WorkoutResponse> todayWorkouts = workoutStore.stream()
                .filter(w -> w.getDate().equals(today))
                .map(this::toResponse)
                .toList();
        return ResponseEntity.ok(todayWorkouts);
    }

    @PostMapping
    public ResponseEntity<WorkoutResponse> createWorkout(@RequestBody CreateWorkoutRequest req) {
        Workout workout = new Workout();
        workout.setId((long) (workoutStore.size() + 1));
        workout.setName(req.name());
        workout.setDescription(req.description());
        workout.setDate(req.date() != null ? req.date() : LocalDate.now());
        workout.setStartTime(LocalTime.now());
        workoutStore.add(workout);
        return ResponseEntity.ok(toResponse(workout));
    }

    @PutMapping("/{id}")
    public ResponseEntity<WorkoutResponse> updateWorkout(@PathVariable Long id,
            @RequestBody UpdateWorkoutRequest req) {
        return workoutStore.stream()
                .filter(w -> w.getId().equals(id))
                .findFirst()
                .map(w -> {
                    if (req.name() != null)
                        w.setName(req.name());
                    if (req.notes() != null)
                        w.setNotes(req.notes());
                    if (req.completed() != null)
                        w.setCompleted(req.completed());
                    return ResponseEntity.ok(toResponse(w));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping("/{id}/complete")
    public ResponseEntity<WorkoutResponse> completeWorkout(@PathVariable Long id) {
        return workoutStore.stream()
                .filter(w -> w.getId().equals(id))
                .findFirst()
                .map(w -> {
                    w.setCompleted(true);
                    w.setEndTime(LocalTime.now());
                    return ResponseEntity.ok(toResponse(w));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteWorkout(@PathVariable Long id) {
        boolean removed = workoutStore.removeIf(w -> w.getId().equals(id));
        return removed ? ResponseEntity.noContent().build() : ResponseEntity.notFound().build();
    }

    private WorkoutResponse toResponse(Workout w) {
        List<ExerciseResponse> exercises = w.getExercises().stream()
                .map(e -> new ExerciseResponse(
                        e.getId(), e.getName(), e.getMuscleGroup(),
                        e.getSetRecords().stream()
                                .map(s -> new SetRecordResponse(s.getId(), s.getSetNumber(),
                                        s.getWeight(), s.getReps(), s.getRpe()))
                                .toList()))
                .toList();

        return new WorkoutResponse(w.getId(), w.getName(), w.getDescription(), w.getDate(),
                w.getStartTime(), w.getEndTime(), w.getCompleted(), w.getTotalVolume(),
                w.getAverageRpe(), w.getNotes(), exercises);
    }

    public record CreateWorkoutRequest(String name, String description, LocalDate date) {
    }

    public record UpdateWorkoutRequest(String name, String notes, Boolean completed) {
    }

    public record WorkoutResponse(Long id, String name, String description, LocalDate date,
            LocalTime startTime, LocalTime endTime, Boolean completed, Double totalVolume,
            Double averageRpe, String notes, List<ExerciseResponse> exercises) {
    }

    public record ExerciseResponse(Long id, String name, String muscleGroup,
            List<SetRecordResponse> sets) {
    }

    public record SetRecordResponse(Long id, Integer setNumber, Double weight,
            Integer reps, Double rpe) {
    }
}
