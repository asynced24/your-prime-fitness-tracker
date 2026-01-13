export interface CombatSession {
    id?: number;
    type: CombatType;
    title?: string;
    description?: string;
    date: string;
    startTime?: string;
    endTime?: string;
    durationMinutes: number;
    intensity: number;
    intensityLabel?: string;
    rounds?: number;
    roundDurationSeconds?: number;
    restBetweenRoundsSeconds?: number;
    opponent?: string;
    location?: string;
    techniques?: string;
    notes?: string;
    caloriesBurned?: number;
    heartRateAvg?: number;
    heartRateMax?: number;
}

export type CombatType =
    | 'Boxing'
    | 'Kickboxing'
    | 'Muay Thai'
    | 'BJJ'
    | 'Wrestling'
    | 'MMA'
    | 'Judo'
    | 'Karate'
    | 'Taekwondo'
    | 'Other';

export interface CreateCombatSessionRequest {
    type: CombatType;
    title?: string;
    date?: string;
    durationMinutes: number;
    intensity: number;
    rounds?: number;
    notes?: string;
}

export interface UpdateCombatSessionRequest {
    notes?: string;
    intensity?: number;
}

export interface CombatStats {
    totalSessions: number;
    totalMinutes: number;
    avgIntensity: number;
    totalCalories: number;
}

export const COMBAT_TYPES: CombatType[] = [
    'Boxing',
    'Kickboxing',
    'Muay Thai',
    'BJJ',
    'Wrestling',
    'MMA',
    'Judo',
    'Karate',
    'Taekwondo',
    'Other'
];

export const INTENSITY_LABELS: Record<number, string> = {
    1: 'Very Light',
    2: 'Light',
    3: 'Light',
    4: 'Moderate',
    5: 'Moderate',
    6: 'Moderate',
    7: 'Hard',
    8: 'Hard',
    9: 'Very Hard',
    10: 'Maximum'
};
