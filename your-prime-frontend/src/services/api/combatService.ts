import { CombatSession, CreateCombatSessionRequest, CombatStats, CombatType } from '../../types';
import { getToday } from '../../utils/dateHelpers';

const mockSessions: CombatSession[] = [
    {
        id: 1,
        type: 'Boxing',
        title: 'Heavy Bag Work',
        date: new Date(Date.now() - 86400000).toISOString().split('T')[0],
        startTime: '18:00',
        endTime: '18:45',
        durationMinutes: 45,
        intensity: 7,
        intensityLabel: 'Hard',
        rounds: 6,
        roundDurationSeconds: 180,
        notes: 'Focused on combinations and footwork',
        caloriesBurned: 450,
    },
    {
        id: 2,
        type: 'BJJ',
        title: 'No-Gi Rolling',
        date: new Date(Date.now() - 3 * 86400000).toISOString().split('T')[0],
        startTime: '19:00',
        endTime: '20:00',
        durationMinutes: 60,
        intensity: 8,
        intensityLabel: 'Hard',
        rounds: 8,
        roundDurationSeconds: 300,
        notes: 'Worked on guard passing and submissions',
        caloriesBurned: 600,
    },
    {
        id: 3,
        type: 'Muay Thai',
        title: 'Pad Work & Sparring',
        date: new Date(Date.now() - 5 * 86400000).toISOString().split('T')[0],
        startTime: '17:30',
        endTime: '18:45',
        durationMinutes: 75,
        intensity: 9,
        intensityLabel: 'Very Hard',
        rounds: 5,
        roundDurationSeconds: 180,
        notes: 'Light sparring with focus on teep and low kicks',
        caloriesBurned: 750,
    },
    {
        id: 4,
        type: 'Wrestling',
        title: 'Takedown Drills',
        date: getToday(),
        startTime: '18:00',
        durationMinutes: 50,
        intensity: 7,
        intensityLabel: 'Hard',
        rounds: 10,
        roundDurationSeconds: 300,
        caloriesBurned: 500,
    },
];

let sessionsData = [...mockSessions];

export const combatService = {
    async getAll(): Promise<CombatSession[]> {
        await delay(300);
        return sessionsData;
    },

    async getById(id: number): Promise<CombatSession | undefined> {
        await delay(200);
        return sessionsData.find((s) => s.id === id);
    },

    async getRecent(days: number = 7): Promise<CombatSession[]> {
        await delay(200);
        const cutoff = new Date();
        cutoff.setDate(cutoff.getDate() - days);
        return sessionsData.filter((s) => new Date(s.date) >= cutoff);
    },

    async create(request: CreateCombatSessionRequest): Promise<CombatSession> {
        await delay(300);
        const newSession: CombatSession = {
            id: sessionsData.length + 1,
            type: request.type,
            title: request.title,
            date: request.date || getToday(),
            durationMinutes: request.durationMinutes,
            intensity: request.intensity,
            intensityLabel: getIntensityLabel(request.intensity),
            rounds: request.rounds,
            notes: request.notes,
            startTime: new Date().toTimeString().slice(0, 5),
            caloriesBurned: Math.round(request.durationMinutes * 10 * (request.intensity / 10)),
        };
        sessionsData.push(newSession);
        return newSession;
    },

    async update(id: number, updates: Partial<CombatSession>): Promise<CombatSession> {
        await delay(300);
        const index = sessionsData.findIndex((s) => s.id === id);
        if (index !== -1) {
            sessionsData[index] = { ...sessionsData[index], ...updates };
            return sessionsData[index];
        }
        throw new Error('Combat session not found');
    },

    async delete(id: number): Promise<void> {
        await delay(300);
        sessionsData = sessionsData.filter((s) => s.id !== id);
    },

    async getStats(): Promise<CombatStats> {
        await delay(200);
        const total = sessionsData.length;
        const totalMinutes = sessionsData.reduce((sum, s) => sum + s.durationMinutes, 0);
        const avgIntensity = sessionsData.reduce((sum, s) => sum + s.intensity, 0) / total;
        const totalCalories = sessionsData.reduce((sum, s) => sum + (s.caloriesBurned || 0), 0);

        return {
            totalSessions: total,
            totalMinutes,
            avgIntensity,
            totalCalories,
        };
    },
};

function delay(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
}

function getIntensityLabel(intensity: number): string {
    if (intensity <= 3) return 'Light';
    if (intensity <= 5) return 'Moderate';
    if (intensity <= 7) return 'Hard';
    if (intensity <= 9) return 'Very Hard';
    return 'Maximum';
}

export default combatService;
