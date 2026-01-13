package com.yourprime.controller;

import com.yourprime.domain.model.CombatSession;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.ArrayList;
import java.util.List;

@RestController
@RequestMapping("/api/combat-sessions")
@CrossOrigin(origins = "*")
public class CombatSessionController {

    private final List<CombatSession> sessionStore = new ArrayList<>();

    public CombatSessionController() {
        loadSampleSessions();
    }

    private void loadSampleSessions() {
        sessionStore.add(createSession(1L, "Boxing", "Heavy Bag Work", LocalDate.now().minusDays(1),
                45, 7, 6, 180));
        sessionStore.add(createSession(2L, "BJJ", "No-Gi Rolling", LocalDate.now().minusDays(3),
                60, 8, 8, 300));
        sessionStore.add(createSession(3L, "Muay Thai", "Pad Work & Sparring", LocalDate.now().minusDays(5),
                75, 9, 5, 180));
        sessionStore.add(createSession(4L, "Wrestling", "Takedown Drills", LocalDate.now(),
                50, 7, 10, 300));
    }

    private CombatSession createSession(Long id, String type, String title, LocalDate date,
            int duration, int intensity, int rounds, int roundDuration) {
        CombatSession session = new CombatSession();
        session.setId(id);
        session.setType(type);
        session.setTitle(title);
        session.setDate(date);
        session.setDurationMinutes(duration);
        session.setIntensity(intensity);
        session.setRounds(rounds);
        session.setRoundDurationSeconds(roundDuration);
        session.setStartTime(LocalTime.of(18, 0));
        session.setEndTime(LocalTime.of(18, 0).plusMinutes(duration));
        session.setCaloriesBurned((int) (duration * 10 * (intensity / 10.0)));
        return session;
    }

    @GetMapping
    public ResponseEntity<List<CombatSessionResponse>> getAllSessions() {
        List<CombatSessionResponse> responses = sessionStore.stream()
                .map(this::toResponse)
                .toList();
        return ResponseEntity.ok(responses);
    }

    @GetMapping("/{id}")
    public ResponseEntity<CombatSessionResponse> getSession(@PathVariable Long id) {
        return sessionStore.stream()
                .filter(s -> s.getId().equals(id))
                .findFirst()
                .map(s -> ResponseEntity.ok(toResponse(s)))
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/recent")
    public ResponseEntity<List<CombatSessionResponse>> getRecentSessions(
            @RequestParam(defaultValue = "7") int days) {
        LocalDate cutoff = LocalDate.now().minusDays(days);
        List<CombatSessionResponse> recent = sessionStore.stream()
                .filter(s -> s.getDate().isAfter(cutoff))
                .map(this::toResponse)
                .toList();
        return ResponseEntity.ok(recent);
    }

    @PostMapping
    public ResponseEntity<CombatSessionResponse> createSession(@RequestBody CreateSessionRequest req) {
        CombatSession session = new CombatSession();
        session.setId((long) (sessionStore.size() + 1));
        session.setType(req.type());
        session.setTitle(req.title());
        session.setDate(req.date() != null ? req.date() : LocalDate.now());
        session.setDurationMinutes(req.durationMinutes());
        session.setIntensity(req.intensity());
        session.setRounds(req.rounds());
        session.setNotes(req.notes());
        session.setStartTime(LocalTime.now());
        sessionStore.add(session);
        return ResponseEntity.ok(toResponse(session));
    }

    @PutMapping("/{id}")
    public ResponseEntity<CombatSessionResponse> updateSession(@PathVariable Long id,
            @RequestBody UpdateSessionRequest req) {
        return sessionStore.stream()
                .filter(s -> s.getId().equals(id))
                .findFirst()
                .map(s -> {
                    if (req.notes() != null)
                        s.setNotes(req.notes());
                    if (req.intensity() != null)
                        s.setIntensity(req.intensity());
                    return ResponseEntity.ok(toResponse(s));
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteSession(@PathVariable Long id) {
        boolean removed = sessionStore.removeIf(s -> s.getId().equals(id));
        return removed ? ResponseEntity.noContent().build() : ResponseEntity.notFound().build();
    }

    @GetMapping("/stats")
    public ResponseEntity<CombatStats> getStats() {
        int totalSessions = sessionStore.size();
        int totalMinutes = sessionStore.stream().mapToInt(CombatSession::getDurationMinutes).sum();
        double avgIntensity = sessionStore.stream().mapToInt(CombatSession::getIntensity).average().orElse(0);
        int totalCalories = sessionStore.stream()
                .filter(s -> s.getCaloriesBurned() != null)
                .mapToInt(CombatSession::getCaloriesBurned).sum();

        return ResponseEntity.ok(new CombatStats(totalSessions, totalMinutes, avgIntensity, totalCalories));
    }

    private CombatSessionResponse toResponse(CombatSession s) {
        return new CombatSessionResponse(s.getId(), s.getType(), s.getTitle(), s.getDate(),
                s.getStartTime(), s.getEndTime(), s.getDurationMinutes(), s.getIntensity(),
                s.getIntensityLabel(), s.getRounds(), s.getRoundDurationSeconds(),
                s.getNotes(), s.getCaloriesBurned());
    }

    public record CreateSessionRequest(String type, String title, LocalDate date,
            int durationMinutes, int intensity, Integer rounds, String notes) {
    }

    public record UpdateSessionRequest(String notes, Integer intensity) {
    }

    public record CombatSessionResponse(Long id, String type, String title, LocalDate date,
            LocalTime startTime, LocalTime endTime, Integer durationMinutes, Integer intensity,
            String intensityLabel, Integer rounds, Integer roundDurationSeconds,
            String notes, Integer caloriesBurned) {
    }

    public record CombatStats(int totalSessions, int totalMinutes, double avgIntensity, int totalCalories) {
    }
}
