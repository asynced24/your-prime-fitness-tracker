export interface User {
    id: number;
    username: string;
    email: string;
    firstName?: string;
    lastName?: string;
    createdAt: string;
    preferences?: UserPreferences;
}

export interface UserPreferences {
    theme: 'light' | 'dark';
    weightUnit: 'kg' | 'lbs';
    notifications: boolean;
    defaultRestTime: number;
}

export interface SetRecord {
    id?: number;
    setNumber: number;
    weight: number;
    reps: number;
    rpe?: number;
    setType?: 'warmup' | 'working' | 'drop';
    restSeconds?: number;
    notes?: string;
    completed?: boolean;
    timestamp?: string;
}

export interface Exercise {
    id?: number;
    name: string;
    muscleGroup: string;
    category?: string;
    equipment?: string;
    instructions?: string;
    orderIndex?: number;
    targetSets?: number;
    targetReps?: number;
    targetWeight?: number;
    notes?: string;
    sets: SetRecord[];
}

export interface Workout {
    id?: number;
    name: string;
    description?: string;
    date: string;
    startTime?: string;
    endTime?: string;
    dayOfWeek?: string;
    completed: boolean;
    notes?: string;
    totalVolume?: number;
    averageRpe?: number;
    exercises: Exercise[];
}

export interface CreateWorkoutRequest {
    name: string;
    description?: string;
    date?: string;
}

export interface UpdateWorkoutRequest {
    name?: string;
    notes?: string;
    completed?: boolean;
}

export interface WorkoutSummary {
    workoutId: number;
    workoutName: string;
    exerciseCount: number;
    totalSets: number;
    totalVolume: number;
    averageRpe: number;
    durationMinutes: number;
}
