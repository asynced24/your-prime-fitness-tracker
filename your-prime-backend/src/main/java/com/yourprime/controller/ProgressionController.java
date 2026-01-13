package com.yourprime.controller;

import com.yourprime.application.usecase.CalculateWeeklyProgressionUseCase;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

@RestController
@RequestMapping("/api/progression")
@CrossOrigin(origins = "*")
public class ProgressionController {

    private final CalculateWeeklyProgressionUseCase progressionUseCase;

    public ProgressionController(CalculateWeeklyProgressionUseCase progressionUseCase) {
        this.progressionUseCase = progressionUseCase;
    }

    @GetMapping("/weekly")
    public ResponseEntity<WeeklyProgressionResponse> getWeeklyProgression() {
        return ResponseEntity.ok(buildWeeklyProgression());
    }

    @GetMapping("/chart")
    public ResponseEntity<List<ProgressionChartData>> getProgressionChart(
            @RequestParam(defaultValue = "8") int weeks) {
        return ResponseEntity.ok(generateChartData(weeks));
    }

    @GetMapping("/volume")
    public ResponseEntity<List<VolumeChartData>> getVolumeChart(
            @RequestParam(defaultValue = "8") int weeks) {
        return ResponseEntity.ok(generateVolumeData(weeks));
    }

    @GetMapping("/rpe-trend")
    public ResponseEntity<List<RPETrendData>> getRpeTrend(
            @RequestParam(defaultValue = "8") int weeks) {
        return ResponseEntity.ok(generateRpeTrend(weeks));
    }

    @GetMapping("/summary")
    public ResponseEntity<ProgressionSummary> getProgressionSummary() {
        return ResponseEntity.ok(new ProgressionSummary(
                45000.0, 42000.0, 7.1, 5.2, 3.5, false, true));
    }

    private WeeklyProgressionResponse buildWeeklyProgression() {
        return new WeeklyProgressionResponse(
                1, 2026,
                LocalDate.now().minusDays(6),
                LocalDate.now(),
                45000.0, 42000.0, 3000.0, 7.14,
                7.2, 6.8, 0.4,
                48, 420, 5, 2, 480);
    }

    private List<ProgressionChartData> generateChartData(int weeks) {
        List<ProgressionChartData> data = new ArrayList<>();
        LocalDate now = LocalDate.now();
        double volume = 35000;
        for (int i = weeks - 1; i >= 0; i--) {
            volume += (Math.random() - 0.3) * 2000;
            data.add(new ProgressionChartData(
                    "Week " + (weeks - i),
                    now.minusWeeks(i),
                    volume,
                    6.5 + Math.random() * 2,
                    (Math.random() - 0.4) * 10));
        }
        return data;
    }

    private List<VolumeChartData> generateVolumeData(int weeks) {
        List<VolumeChartData> data = new ArrayList<>();
        LocalDate now = LocalDate.now();
        for (int i = weeks - 1; i >= 0; i--) {
            data.add(new VolumeChartData(
                    "Week " + (weeks - i),
                    now.minusWeeks(i),
                    8000 + Math.random() * 3000,
                    7000 + Math.random() * 2500,
                    6000 + Math.random() * 2000,
                    5000 + Math.random() * 2000,
                    4000 + Math.random() * 1500));
        }
        return data;
    }

    private List<RPETrendData> generateRpeTrend(int weeks) {
        List<RPETrendData> data = new ArrayList<>();
        LocalDate now = LocalDate.now();
        for (int i = weeks - 1; i >= 0; i--) {
            data.add(new RPETrendData(
                    "Week " + (weeks - i),
                    now.minusWeeks(i),
                    6.5 + Math.random() * 2,
                    9.0 + Math.random(),
                    5.0 + Math.random() * 1.5));
        }
        return data;
    }

    public record WeeklyProgressionResponse(
            int weekNumber, int year, LocalDate weekStart, LocalDate weekEnd,
            double totalVolume, double previousVolume, double volumeChange, double volumeChangePercent,
            double averageRpe, double previousRpe, double rpeChange,
            int totalSets, int totalReps, int workoutsCompleted, int combatSessions, int trainingMinutes) {
    }

    public record ProgressionChartData(String label, LocalDate date, double volume,
            double rpe, double changePercent) {
    }

    public record VolumeChartData(String label, LocalDate date, double chest, double back,
            double legs, double shoulders, double arms) {
    }

    public record RPETrendData(String label, LocalDate date, double average,
            double max, double min) {
    }

    public record ProgressionSummary(double currentVolume, double previousVolume,
            double changePercent, double averageRpe, double progressionRate,
            boolean isStalling, boolean isProgressing) {
    }
}
