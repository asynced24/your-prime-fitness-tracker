package com.yourprime.domain.service;

import com.yourprime.domain.model.ProgressionLog;
import com.yourprime.domain.model.User;
import com.yourprime.domain.model.Workout;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.temporal.WeekFields;
import java.util.List;
import java.util.Locale;

@Service
public class ProgressionCalculationService {

    private final VolumeCalculationService volumeCalculationService;
    private final RPEAveragingService rpeAveragingService;

    public ProgressionCalculationService(VolumeCalculationService volumeCalculationService,
            RPEAveragingService rpeAveragingService) {
        this.volumeCalculationService = volumeCalculationService;
        this.rpeAveragingService = rpeAveragingService;
    }

    public ProgressionLog calculateWeeklyProgression(List<Workout> weekWorkouts,
            ProgressionLog previousWeek,
            User user) {
        LocalDate now = LocalDate.now();
        WeekFields weekFields = WeekFields.of(Locale.getDefault());
        int weekNumber = now.get(weekFields.weekOfWeekBasedYear());
        int year = now.getYear();

        LocalDate weekStart = now.with(weekFields.dayOfWeek(), 1);
        LocalDate weekEnd = weekStart.plusDays(6);

        double totalVolume = volumeCalculationService.calculateTotalVolume(weekWorkouts);
        double averageRpe = rpeAveragingService.calculateAverageRpeForWorkouts(weekWorkouts);

        ProgressionLog log = new ProgressionLog(weekNumber, year, weekStart, weekEnd,
                totalVolume, averageRpe, user);

        log.setTotalSets(volumeCalculationService.calculateTotalSets(weekWorkouts));
        log.setTotalReps(volumeCalculationService.calculateTotalReps(weekWorkouts));
        log.setWorkoutsCompleted(weekWorkouts.size());

        if (previousWeek != null) {
            log.calculateVolumeProgression(previousWeek.getTotalVolume());
            log.setPreviousWeekRpe(previousWeek.getAverageRpe());
            log.setRpeChange(averageRpe - previousWeek.getAverageRpe());
        }

        return log;
    }

    public double calculateProgressionRate(List<ProgressionLog> logs) {
        if (logs == null || logs.size() < 2) {
            return 0.0;
        }
        double totalChange = 0.0;
        int count = 0;
        for (int i = 1; i < logs.size(); i++) {
            Double current = logs.get(i).getTotalVolume();
            Double previous = logs.get(i - 1).getTotalVolume();
            if (previous != null && previous > 0) {
                totalChange += ((current - previous) / previous) * 100;
                count++;
            }
        }
        return count > 0 ? totalChange / count : 0.0;
    }

    public boolean isProgressionStalling(List<ProgressionLog> recentLogs) {
        if (recentLogs == null || recentLogs.size() < 3) {
            return false;
        }
        int stalledWeeks = 0;
        for (int i = 1; i < recentLogs.size(); i++) {
            Double changePercent = recentLogs.get(i).getVolumeChangePercent();
            if (changePercent != null && changePercent < 2.0) {
                stalledWeeks++;
            }
        }
        return stalledWeeks >= 2;
    }
}
