package com.yourprime.application.usecase;

import com.yourprime.domain.model.DeloadFlag;
import com.yourprime.domain.model.ProgressionLog;
import com.yourprime.domain.model.User;
import com.yourprime.domain.model.Workout;
import com.yourprime.domain.service.DeloadDetectionService;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
public class DetectDeloadTriggerUseCase {

    private final DeloadDetectionService deloadDetectionService;

    public DetectDeloadTriggerUseCase(DeloadDetectionService deloadDetectionService) {
        this.deloadDetectionService = deloadDetectionService;
    }

    public DeloadFlag checkForDeloadTrigger(List<Workout> recentWorkouts,
            ProgressionLog currentWeek,
            User user) {
        return deloadDetectionService.checkDeloadTriggers(recentWorkouts, currentWeek, user);
    }

    public DeloadCheckResult performDeloadCheck(List<Workout> recentWorkouts,
            ProgressionLog currentWeek,
            List<ProgressionLog> progressionHistory,
            User user) {
        DeloadFlag flag = deloadDetectionService.checkDeloadTriggers(
                recentWorkouts, currentWeek, user);

        boolean shouldDeload = false;
        if (currentWeek != null) {
            shouldDeload = deloadDetectionService.shouldDeload(currentWeek, progressionHistory);
        }

        String recommendation = generateRecommendation(flag, shouldDeload, currentWeek);

        return new DeloadCheckResult(
                flag != null,
                flag,
                shouldDeload,
                recommendation);
    }

    private String generateRecommendation(DeloadFlag flag, boolean shouldDeload,
            ProgressionLog currentWeek) {
        if (flag != null && flag.isCritical()) {
            return "CRITICAL: Immediate deload recommended. Reduce volume by 50% for 1 week.";
        }
        if (shouldDeload) {
            return "Deload week recommended. Reduce volume by 40% and focus on recovery.";
        }
        if (flag != null && flag.isWarning()) {
            return "Warning: " + flag.getReason() + ". Monitor closely and consider rest.";
        }
        if (currentWeek != null && currentWeek.getAverageRpe() >= 8.0) {
            return "Training intensity is high. Ensure adequate recovery.";
        }
        return "Training load is within acceptable range. Continue as planned.";
    }

    public void acknowledgeDeloadFlag(DeloadFlag flag) {
        if (flag != null) {
            flag.acknowledge();
        }
    }

    public List<DeloadFlag> getRecentUnacknowledgedFlags(List<DeloadFlag> allFlags) {
        LocalDate oneWeekAgo = LocalDate.now().minusWeeks(1);
        return allFlags.stream()
                .filter(f -> !f.getAcknowledged())
                .filter(f -> f.getFlagDate().isAfter(oneWeekAgo))
                .toList();
    }

    public record DeloadCheckResult(
            boolean flagTriggered,
            DeloadFlag flag,
            boolean deloadRecommended,
            String recommendation) {
    }
}
