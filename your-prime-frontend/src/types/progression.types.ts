export interface ProgressionLog {
    id?: number;
    weekNumber: number;
    year: number;
    weekStartDate: string;
    weekEndDate: string;
    totalVolume: number;
    previousWeekVolume?: number;
    volumeChange?: number;
    volumeChangePercent?: number;
    averageRpe: number;
    previousWeekRpe?: number;
    rpeChange?: number;
    totalSets?: number;
    totalReps?: number;
    workoutsCompleted?: number;
    combatSessionsCompleted?: number;
    totalTrainingMinutes?: number;
    notes?: string;
}

export interface ProgressionChartData {
    label: string;
    date: string;
    volume: number;
    rpe: number;
    changePercent: number;
}

export interface VolumeChartData {
    label: string;
    date: string;
    chest: number;
    back: number;
    legs: number;
    shoulders: number;
    arms: number;
}

export interface RPETrendData {
    label: string;
    date: string;
    average: number;
    max: number;
    min: number;
}

export interface ProgressionSummary {
    currentVolume: number;
    previousVolume: number;
    changePercent: number;
    averageRpe: number;
    progressionRate: number;
    isStalling: boolean;
    isProgressing: boolean;
}

export interface WeeklyProgressionResponse {
    weekNumber: number;
    year: number;
    weekStart: string;
    weekEnd: string;
    totalVolume: number;
    previousVolume: number;
    volumeChange: number;
    volumeChangePercent: number;
    averageRpe: number;
    previousRpe: number;
    rpeChange: number;
    totalSets: number;
    totalReps: number;
    workoutsCompleted: number;
    combatSessions: number;
    trainingMinutes: number;
}
