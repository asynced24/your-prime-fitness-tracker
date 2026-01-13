package com.yourprime.application.usecase;

import com.yourprime.domain.model.CombatSession;
import com.yourprime.domain.model.ProgressionLog;
import com.yourprime.domain.model.Workout;
import com.yourprime.domain.service.VolumeCalculationService;
import com.yourprime.domain.service.RPEAveragingService;
import org.springframework.stereotype.Service;

import java.time.DayOfWeek;
import java.time.LocalDate;
import java.util.List;
import java.util.Map;

@Service
public class GetWeeklySummaryUseCase {

    private final VolumeCalculationService volumeCalculationService;
    private final RPEAveragingService rpeAveragingService;

    public GetWeeklySummaryUseCase(VolumeCalculationService volumeCalculationService,
            RPEAveragingService rpeAveragingService) {
        this.volumeCalculationService = volumeCalculationService;
        this.rpeAveragingService = rpeAveragingService;
    }

    public WeeklySummary getWeeklySummary(List<Workout> workouts,
            List<CombatSession> combatSessions,
            ProgressionLog progressionLog) {
        LocalDate today = LocalDate.now();
        LocalDate weekStart = today.with(DayOfWeek.MONDAY);
        LocalDate weekEnd = weekStart.plusDays(6);

        List<Workout> weekWorkouts = workouts.stream()
                .filter(w -> !w.getDate().isBefore(weekStart) && !w.getDate().isAfter(weekEnd))
                .toList();

        List<CombatSession> weekCombat = combatSessions.stream()
                .filter(c -> !c.getDate().isBefore(weekStart) && !c.getDate().isAfter(weekEnd))
                .toList();

        double totalVolume = volumeCalculationService.calculateTotalVolume(weekWorkouts);
        double averageRpe = rpeAveragingService.calculateAverageRpeForWorkouts(weekWorkouts);
        int totalSets = volumeCalculationService.calculateTotalSets(weekWorkouts);
        int totalReps = volumeCalculationService.calculateTotalReps(weekWorkouts);

        int combatMinutes = weekCombat.stream()
                .mapToInt(CombatSession::getDurationMinutes)
                .sum();

        double avgCombatIntensity = weekCombat.stream()
                .mapToInt(CombatSession::getIntensity)
                .average()
                .orElse(0.0);

        Map<String, Double> volumeByMuscle = volumeCalculationService
                .calculateVolumeByMuscleGroup(weekWorkouts);

        Double volumeChange = null;
        if (progressionLog != null && progressionLog.getVolumeChangePercent() != null) {
            volumeChange = progressionLog.getVolumeChangePercent();
        }

        return new WeeklySummary(
                weekStart,
                weekEnd,
                weekWorkouts.size(),
                weekCombat.size(),
                totalVolume,
                averageRpe,
                totalSets,
                totalReps,
                combatMinutes,
                avgCombatIntensity,
                volumeByMuscle,
                volumeChange);
    }

    public record WeeklySummary(
            LocalDate weekStart,
            LocalDate weekEnd,
            int workoutsCompleted,
            int combatSessionsCompleted,
            double totalVolume,
            double averageRpe,
            int totalSets,
            int totalReps,
            int combatTrainingMinutes,
            double averageCombatIntensity,
            Map<String, Double> volumeByMuscleGroup,
            Double volumeChangePercent) {
    }
}
