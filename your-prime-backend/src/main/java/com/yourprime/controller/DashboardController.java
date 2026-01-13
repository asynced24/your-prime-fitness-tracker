package com.yourprime.controller;

import com.yourprime.application.usecase.GetTodayScheduleUseCase;
import com.yourprime.application.usecase.GetWeeklySummaryUseCase;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/dashboard")
@CrossOrigin(origins = "*")
public class DashboardController {

        private final GetTodayScheduleUseCase todayScheduleUseCase;
        private final GetWeeklySummaryUseCase weeklySummaryUseCase;

        public DashboardController(GetTodayScheduleUseCase todayScheduleUseCase,
                        GetWeeklySummaryUseCase weeklySummaryUseCase) {
                this.todayScheduleUseCase = todayScheduleUseCase;
                this.weeklySummaryUseCase = weeklySummaryUseCase;
        }

        @GetMapping("/today")
        public ResponseEntity<TodayDashboard> getTodayDashboard() {
                return ResponseEntity.ok(getTodayDashboardMock());
        }

        @GetMapping("/summary")
        public ResponseEntity<WeeklySummaryResponse> getWeeklySummary() {
                return ResponseEntity.ok(getWeeklySummaryMock());
        }

        @GetMapping("/deload-status")
        public ResponseEntity<DeloadStatus> getDeloadStatus() {
                return ResponseEntity.ok(new DeloadStatus(
                                false, null, "warning",
                                "Training load is within acceptable range. Continue as planned.",
                                7.2, 8.5, 4));
        }

        @GetMapping("/quick-stats")
        public ResponseEntity<QuickStats> getQuickStats() {
                return ResponseEntity.ok(new QuickStats(
                                5, 2, 45000.0, 7.2, 480, 12500));
        }

        private TodayDashboard getTodayDashboardMock() {
                List<ScheduleItem> items = List.of(
                                new ScheduleItem(1L, "workout", "Push Day", LocalTime.of(9, 0), false,
                                                "Chest, Shoulders, Triceps"),
                                new ScheduleItem(2L, "combat", "Boxing Session", LocalTime.of(18, 0), false,
                                                "Bag work and mitt drills"));

                return new TodayDashboard(
                                LocalDate.now(),
                                LocalDate.now().getDayOfWeek().toString(),
                                items,
                                2, 0,
                                new NextWorkout(1L, "Push Day", LocalTime.of(9, 0),
                                                List.of("Bench Press", "Overhead Press", "Incline DB Press")));
        }

        private WeeklySummaryResponse getWeeklySummaryMock() {
                return new WeeklySummaryResponse(
                                LocalDate.now().minusDays(6),
                                LocalDate.now(),
                                5, 2,
                                45000.0, 7.2,
                                48, 420,
                                135, 7.5,
                                Map.of("Chest", 12000.0, "Back", 10000.0, "Legs", 15000.0, "Shoulders", 5000.0, "Arms",
                                                3000.0),
                                7.14);
        }

        public record TodayDashboard(LocalDate date, String dayOfWeek, List<ScheduleItem> schedule,
                        int totalPlanned, int totalCompleted, NextWorkout nextWorkout) {
        }

        public record ScheduleItem(Long id, String type, String name, LocalTime startTime,
                        boolean completed, String description) {
        }

        public record NextWorkout(Long id, String name, LocalTime startTime, List<String> exercises) {
        }

        public record WeeklySummaryResponse(LocalDate weekStart, LocalDate weekEnd,
                        int workoutsCompleted, int combatSessions, double totalVolume, double averageRpe,
                        int totalSets, int totalReps, int combatMinutes, double avgCombatIntensity,
                        Map<String, Double> volumeByMuscle, double volumeChangePercent) {
        }

        public record DeloadStatus(boolean triggered, String reason, String severity,
                        String recommendation, double currentRpe, double threshold, int weeksWithoutDeload) {
        }

        public record QuickStats(int workoutsThisWeek, int combatSessionsThisWeek,
                        double weeklyVolume, double avgRpe, int trainingMinutes, int caloriesBurned) {
        }
}
