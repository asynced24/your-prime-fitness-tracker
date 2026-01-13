package com.yourprime.application.usecase;

import com.yourprime.domain.model.CombatSession;
import com.yourprime.domain.model.Workout;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.Comparator;
import java.util.List;

@Service
public class GetTodayScheduleUseCase {

    public TodaySchedule getTodaySchedule(List<Workout> workouts,
            List<CombatSession> combatSessions) {
        LocalDate today = LocalDate.now();

        List<Workout> todayWorkouts = workouts.stream()
                .filter(w -> w.getDate().equals(today))
                .sorted(Comparator
                        .comparing(w -> w.getStartTime() != null ? w.getStartTime() : java.time.LocalTime.MIDNIGHT))
                .toList();

        List<CombatSession> todayCombat = combatSessions.stream()
                .filter(c -> c.getDate().equals(today))
                .sorted(Comparator
                        .comparing(c -> c.getStartTime() != null ? c.getStartTime() : java.time.LocalTime.MIDNIGHT))
                .toList();

        Workout nextWorkout = todayWorkouts.stream()
                .filter(w -> !w.getCompleted())
                .findFirst()
                .orElse(null);

        int completedWorkouts = (int) todayWorkouts.stream()
                .filter(Workout::getCompleted)
                .count();

        int totalPlanned = todayWorkouts.size() + todayCombat.size();
        int totalCompleted = completedWorkouts + (int) todayCombat.stream()
                .filter(c -> c.getEndTime() != null)
                .count();

        return new TodaySchedule(
                todayWorkouts,
                todayCombat,
                nextWorkout,
                totalPlanned,
                totalCompleted,
                today.getDayOfWeek().toString());
    }

    public List<ScheduleItem> getScheduleItems(List<Workout> workouts,
            List<CombatSession> combatSessions) {
        LocalDate today = LocalDate.now();

        List<ScheduleItem> workoutItems = workouts.stream()
                .filter(w -> w.getDate().equals(today))
                .map(w -> new ScheduleItem(
                        w.getId(),
                        "workout",
                        w.getName(),
                        w.getStartTime(),
                        w.getCompleted(),
                        w.getDescription()))
                .toList();

        List<ScheduleItem> combatItems = combatSessions.stream()
                .filter(c -> c.getDate().equals(today))
                .map(c -> new ScheduleItem(
                        c.getId(),
                        "combat",
                        c.getTitle() != null ? c.getTitle() : c.getType() + " Session",
                        c.getStartTime(),
                        c.getEndTime() != null,
                        c.getDescription()))
                .toList();

        return java.util.stream.Stream.concat(workoutItems.stream(), combatItems.stream())
                .sorted(Comparator
                        .comparing(item -> item.startTime() != null ? item.startTime() : java.time.LocalTime.MAX))
                .toList();
    }

    public record TodaySchedule(
            List<Workout> workouts,
            List<CombatSession> combatSessions,
            Workout nextWorkout,
            int totalPlanned,
            int totalCompleted,
            String dayOfWeek) {
    }

    public record ScheduleItem(
            Long id,
            String type,
            String name,
            java.time.LocalTime startTime,
            boolean completed,
            String description) {
    }
}
