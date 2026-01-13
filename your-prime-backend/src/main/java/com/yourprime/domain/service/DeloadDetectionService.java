package com.yourprime.domain.service;

import com.yourprime.domain.model.DeloadFlag;
import com.yourprime.domain.model.ProgressionLog;
import com.yourprime.domain.model.User;
import com.yourprime.domain.model.Workout;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
public class DeloadDetectionService {

    private static final double RPE_THRESHOLD = 8.5;
    private static final double VOLUME_SPIKE_THRESHOLD = 20.0;
    private static final int CONSECUTIVE_HIGH_RPE_DAYS = 3;

    private final RPEAveragingService rpeAveragingService;

    public DeloadDetectionService(RPEAveragingService rpeAveragingService) {
        this.rpeAveragingService = rpeAveragingService;
    }

    public DeloadFlag checkDeloadTriggers(List<Workout> recentWorkouts,
            ProgressionLog currentWeek,
            User user) {
        double averageRpe = rpeAveragingService.calculateAverageRpeForWorkouts(recentWorkouts);
        int consecutiveHighRpeDays = countConsecutiveHighRpeDays(recentWorkouts);

        if (averageRpe >= RPE_THRESHOLD) {
            DeloadFlag flag = createDeloadFlag("High average RPE detected", user);
            flag.setCurrentAverageRpe(averageRpe);
            flag.setRpeThreshold(RPE_THRESHOLD);
            flag.setSeverity(averageRpe >= 9.5 ? "critical" : "warning");
            flag.setRecommendedAction("Consider reducing volume by 40-50% for 1 week");
            return flag;
        }

        if (consecutiveHighRpeDays >= CONSECUTIVE_HIGH_RPE_DAYS) {
            DeloadFlag flag = createDeloadFlag("Consecutive high RPE days", user);
            flag.setConsecutiveHighRpeDays(consecutiveHighRpeDays);
            flag.setSeverity("warning");
            flag.setRecommendedAction("Take 1-2 rest days or reduce intensity");
            return flag;
        }

        if (currentWeek != null && currentWeek.getVolumeChangePercent() != null
                && currentWeek.getVolumeChangePercent() > VOLUME_SPIKE_THRESHOLD) {
            DeloadFlag flag = createDeloadFlag("Volume spike detected", user);
            flag.setCurrentVolume(currentWeek.getTotalVolume());
            flag.setVolumeThreshold(VOLUME_SPIKE_THRESHOLD);
            flag.setSeverity("warning");
            flag.setRecommendedAction("Monitor fatigue levels closely");
            return flag;
        }

        return null;
    }

    private DeloadFlag createDeloadFlag(String reason, User user) {
        return new DeloadFlag(reason, LocalDate.now(), user);
    }

    private int countConsecutiveHighRpeDays(List<Workout> workouts) {
        int count = 0;
        int maxCount = 0;
        for (Workout workout : workouts) {
            Double rpe = workout.getAverageRpe();
            if (rpe != null && rpe >= RPE_THRESHOLD) {
                count++;
                maxCount = Math.max(maxCount, count);
            } else {
                count = 0;
            }
        }
        return maxCount;
    }

    public boolean shouldDeload(ProgressionLog currentWeek, List<ProgressionLog> history) {
        if (currentWeek.getAverageRpe() >= 9.0)
            return true;
        if (history.size() >= 4) {
            long highRpeWeeks = history.stream()
                    .filter(log -> log.getAverageRpe() >= 8.0)
                    .count();
            if (highRpeWeeks >= 3)
                return true;
        }
        return false;
    }
}
