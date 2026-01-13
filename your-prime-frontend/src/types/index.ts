export * from './workout.types';
export * from './progression.types';
export * from './combat.types';

export interface DeloadFlag {
    id?: number;
    triggered: boolean;
    reason: string;
    recommendedAction?: string;
    flagDate: string;
    currentAverageRpe?: number;
    rpeThreshold?: number;
    currentVolume?: number;
    volumeThreshold?: number;
    consecutiveHighRpeDays?: number;
    severity?: 'warning' | 'critical';
    acknowledged: boolean;
    acknowledgedAt?: string;
    notes?: string;
}

export interface DeloadStatus {
    triggered: boolean;
    reason?: string;
    severity?: string;
    recommendation: string;
    currentRpe: number;
    threshold: number;
    weeksWithoutDeload: number;
}

export interface TodayDashboard {
    date: string;
    dayOfWeek: string;
    schedule: ScheduleItem[];
    totalPlanned: number;
    totalCompleted: number;
    nextWorkout?: NextWorkout;
}

export interface ScheduleItem {
    id: number;
    type: 'workout' | 'combat';
    name: string;
    startTime?: string;
    completed: boolean;
    description?: string;
}

export interface NextWorkout {
    id: number;
    name: string;
    startTime?: string;
    exercises: string[];
}

export interface WeeklySummary {
    weekStart: string;
    weekEnd: string;
    workoutsCompleted: number;
    combatSessions: number;
    totalVolume: number;
    averageRpe: number;
    totalSets: number;
    totalReps: number;
    combatMinutes: number;
    avgCombatIntensity: number;
    volumeByMuscle: Record<string, number>;
    volumeChangePercent: number;
}

export interface QuickStats {
    workoutsThisWeek: number;
    combatSessionsThisWeek: number;
    weeklyVolume: number;
    avgRpe: number;
    trainingMinutes: number;
    caloriesBurned: number;
}

export interface ApiResponse<T> {
    data: T;
    success: boolean;
    message?: string;
}

export interface ApiError {
    status: number;
    error: string;
    message: string;
    timestamp: string;
}
