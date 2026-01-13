package com.yourprime.domain.model;

import jakarta.persistence.*;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "progression_logs")
public class ProgressionLog {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private Integer weekNumber;

    @Column(nullable = false)
    private Integer year;

    @Column(nullable = false)
    private LocalDate weekStartDate;

    @Column(nullable = false)
    private LocalDate weekEndDate;

    @Column(nullable = false)
    private Double totalVolume;

    private Double previousWeekVolume;

    private Double volumeChange;

    private Double volumeChangePercent;

    @Column(nullable = false)
    private Double averageRpe;

    private Double previousWeekRpe;

    private Double rpeChange;

    private Integer totalSets;

    private Integer totalReps;

    private Integer workoutsCompleted;

    private Integer combatSessionsCompleted;

    private Integer totalTrainingMinutes;

    @Column(columnDefinition = "TEXT")
    private String notes;

    @Column(nullable = false)
    private LocalDateTime createdAt;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    public ProgressionLog() {
        this.createdAt = LocalDateTime.now();
    }

    public ProgressionLog(Integer weekNumber, Integer year, LocalDate weekStartDate,
            LocalDate weekEndDate, Double totalVolume, Double averageRpe, User user) {
        this();
        this.weekNumber = weekNumber;
        this.year = year;
        this.weekStartDate = weekStartDate;
        this.weekEndDate = weekEndDate;
        this.totalVolume = totalVolume;
        this.averageRpe = averageRpe;
        this.user = user;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Integer getWeekNumber() {
        return weekNumber;
    }

    public void setWeekNumber(Integer weekNumber) {
        this.weekNumber = weekNumber;
    }

    public Integer getYear() {
        return year;
    }

    public void setYear(Integer year) {
        this.year = year;
    }

    public LocalDate getWeekStartDate() {
        return weekStartDate;
    }

    public void setWeekStartDate(LocalDate weekStartDate) {
        this.weekStartDate = weekStartDate;
    }

    public LocalDate getWeekEndDate() {
        return weekEndDate;
    }

    public void setWeekEndDate(LocalDate weekEndDate) {
        this.weekEndDate = weekEndDate;
    }

    public Double getTotalVolume() {
        return totalVolume;
    }

    public void setTotalVolume(Double totalVolume) {
        this.totalVolume = totalVolume;
    }

    public Double getPreviousWeekVolume() {
        return previousWeekVolume;
    }

    public void setPreviousWeekVolume(Double vol) {
        this.previousWeekVolume = vol;
    }

    public Double getVolumeChange() {
        return volumeChange;
    }

    public void setVolumeChange(Double volumeChange) {
        this.volumeChange = volumeChange;
    }

    public Double getVolumeChangePercent() {
        return volumeChangePercent;
    }

    public void setVolumeChangePercent(Double pct) {
        this.volumeChangePercent = pct;
    }

    public Double getAverageRpe() {
        return averageRpe;
    }

    public void setAverageRpe(Double averageRpe) {
        this.averageRpe = averageRpe;
    }

    public Double getPreviousWeekRpe() {
        return previousWeekRpe;
    }

    public void setPreviousWeekRpe(Double rpe) {
        this.previousWeekRpe = rpe;
    }

    public Double getRpeChange() {
        return rpeChange;
    }

    public void setRpeChange(Double rpeChange) {
        this.rpeChange = rpeChange;
    }

    public Integer getTotalSets() {
        return totalSets;
    }

    public void setTotalSets(Integer totalSets) {
        this.totalSets = totalSets;
    }

    public Integer getTotalReps() {
        return totalReps;
    }

    public void setTotalReps(Integer totalReps) {
        this.totalReps = totalReps;
    }

    public Integer getWorkoutsCompleted() {
        return workoutsCompleted;
    }

    public void setWorkoutsCompleted(Integer wc) {
        this.workoutsCompleted = wc;
    }

    public Integer getCombatSessionsCompleted() {
        return combatSessionsCompleted;
    }

    public void setCombatSessionsCompleted(Integer cs) {
        this.combatSessionsCompleted = cs;
    }

    public Integer getTotalTrainingMinutes() {
        return totalTrainingMinutes;
    }

    public void setTotalTrainingMinutes(Integer mins) {
        this.totalTrainingMinutes = mins;
    }

    public String getNotes() {
        return notes;
    }

    public void setNotes(String notes) {
        this.notes = notes;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public User getUser() {
        return user;
    }

    public void setUser(User user) {
        this.user = user;
    }

    public void calculateVolumeProgression(Double previousVolume) {
        this.previousWeekVolume = previousVolume;
        if (previousVolume != null && previousVolume > 0) {
            this.volumeChange = this.totalVolume - previousVolume;
            this.volumeChangePercent = (this.volumeChange / previousVolume) * 100;
        }
    }

    public boolean isOverreaching() {
        return averageRpe >= 9.0 || (volumeChangePercent != null && volumeChangePercent > 15);
    }

    public String getWeekLabel() {
        return "Week " + weekNumber + " (" + year + ")";
    }
}
