package com.yourprime.application.usecase;

import com.yourprime.domain.model.ProgressionLog;
import com.yourprime.domain.model.User;
import com.yourprime.domain.model.Workout;
import com.yourprime.domain.service.ProgressionCalculationService;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.temporal.WeekFields;
import java.util.ArrayList;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class CalculateWeeklyProgressionUseCase {

    private final ProgressionCalculationService progressionCalculationService;

    public CalculateWeeklyProgressionUseCase(ProgressionCalculationService progressionCalculationService) {
        this.progressionCalculationService = progressionCalculationService;
    }

    public ProgressionLog calculateCurrentWeekProgression(List<Workout> allWorkouts,
            List<ProgressionLog> previousLogs,
            User user) {
        LocalDate now = LocalDate.now();
        WeekFields weekFields = WeekFields.of(Locale.getDefault());
        int currentWeek = now.get(weekFields.weekOfWeekBasedYear());
        int currentYear = now.getYear();

        List<Workout> thisWeekWorkouts = filterWorkoutsByWeek(allWorkouts, currentWeek, currentYear);

        ProgressionLog previousWeek = null;
        if (!previousLogs.isEmpty()) {
            previousWeek = previousLogs.get(previousLogs.size() - 1);
        }

        return progressionCalculationService.calculateWeeklyProgression(
                thisWeekWorkouts, previousWeek, user);
    }

    public List<ProgressionLog> calculateHistoricalProgression(List<Workout> allWorkouts,
            int weeksBack,
            User user) {
        List<ProgressionLog> logs = new ArrayList<>();
        LocalDate now = LocalDate.now();
        WeekFields weekFields = WeekFields.of(Locale.getDefault());

        Map<String, List<Workout>> workoutsByWeek = allWorkouts.stream()
                .collect(Collectors.groupingBy(w -> {
                    int week = w.getDate().get(weekFields.weekOfWeekBasedYear());
                    int year = w.getDate().getYear();
                    return year + "-" + week;
                }));

        ProgressionLog previousLog = null;
        for (int i = weeksBack; i >= 0; i--) {
            LocalDate weekDate = now.minusWeeks(i);
            int week = weekDate.get(weekFields.weekOfWeekBasedYear());
            int year = weekDate.getYear();
            String key = year + "-" + week;

            List<Workout> weekWorkouts = workoutsByWeek.getOrDefault(key, new ArrayList<>());
            ProgressionLog log = progressionCalculationService.calculateWeeklyProgression(
                    weekWorkouts, previousLog, user);
            logs.add(log);
            previousLog = log;
        }

        return logs;
    }

    private List<Workout> filterWorkoutsByWeek(List<Workout> workouts, int week, int year) {
        WeekFields weekFields = WeekFields.of(Locale.getDefault());
        return workouts.stream()
                .filter(w -> {
                    int workoutWeek = w.getDate().get(weekFields.weekOfWeekBasedYear());
                    int workoutYear = w.getDate().getYear();
                    return workoutWeek == week && workoutYear == year;
                })
                .toList();
    }

    public double calculateAverageWeeklyVolume(List<ProgressionLog> logs) {
        if (logs == null || logs.isEmpty())
            return 0.0;
        return logs.stream()
                .mapToDouble(ProgressionLog::getTotalVolume)
                .average()
                .orElse(0.0);
    }

    public WeeklyProgressionSummary getSummary(List<ProgressionLog> logs) {
        if (logs == null || logs.isEmpty()) {
            return new WeeklyProgressionSummary(0, 0, 0, 0, false);
        }
        ProgressionLog latest = logs.get(logs.size() - 1);
        double avgVolume = calculateAverageWeeklyVolume(logs);
        double progressionRate = progressionCalculationService.calculateProgressionRate(logs);
        boolean isStalling = progressionCalculationService.isProgressionStalling(logs);

        return new WeeklyProgressionSummary(
                latest.getTotalVolume(),
                avgVolume,
                progressionRate,
                latest.getAverageRpe(),
                isStalling);
    }

    public record WeeklyProgressionSummary(
            double currentWeekVolume,
            double averageWeeklyVolume,
            double progressionRate,
            double currentAverageRpe,
            boolean isStalling) {
    }
}
