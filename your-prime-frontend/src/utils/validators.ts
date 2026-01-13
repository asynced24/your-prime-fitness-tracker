export const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};

export const validatePassword = (password: string): { valid: boolean; errors: string[] } => {
    const errors: string[] = [];

    if (password.length < 8) {
        errors.push('Password must be at least 8 characters');
    }
    if (!/[A-Z]/.test(password)) {
        errors.push('Password must contain at least one uppercase letter');
    }
    if (!/[a-z]/.test(password)) {
        errors.push('Password must contain at least one lowercase letter');
    }
    if (!/[0-9]/.test(password)) {
        errors.push('Password must contain at least one number');
    }

    return { valid: errors.length === 0, errors };
};

export const validateWeight = (weight: number): boolean => {
    return weight > 0 && weight <= 2000;
};

export const validateReps = (reps: number): boolean => {
    return Number.isInteger(reps) && reps > 0 && reps <= 100;
};

export const validateRpe = (rpe: number): boolean => {
    return rpe >= 1 && rpe <= 10;
};

export const validateIntensity = (intensity: number): boolean => {
    return Number.isInteger(intensity) && intensity >= 1 && intensity <= 10;
};

export const validateDuration = (minutes: number): boolean => {
    return Number.isInteger(minutes) && minutes > 0 && minutes <= 480;
};

export const validateSets = (sets: number): boolean => {
    return Number.isInteger(sets) && sets > 0 && sets <= 20;
};

export const validateWorkoutName = (name: string): { valid: boolean; error?: string } => {
    if (!name || name.trim().length === 0) {
        return { valid: false, error: 'Workout name is required' };
    }
    if (name.length > 100) {
        return { valid: false, error: 'Workout name must be less than 100 characters' };
    }
    return { valid: true };
};

export const validateExerciseName = (name: string): { valid: boolean; error?: string } => {
    if (!name || name.trim().length === 0) {
        return { valid: false, error: 'Exercise name is required' };
    }
    if (name.length > 100) {
        return { valid: false, error: 'Exercise name must be less than 100 characters' };
    }
    return { valid: true };
};

export const validateSetRecord = (set: { weight: number; reps: number; rpe?: number }): {
    valid: boolean;
    errors: string[];
} => {
    const errors: string[] = [];

    if (!validateWeight(set.weight)) {
        errors.push('Weight must be between 0 and 2000');
    }
    if (!validateReps(set.reps)) {
        errors.push('Reps must be between 1 and 100');
    }
    if (set.rpe !== undefined && !validateRpe(set.rpe)) {
        errors.push('RPE must be between 1 and 10');
    }

    return { valid: errors.length === 0, errors };
};

export const isPositiveNumber = (value: unknown): boolean => {
    return typeof value === 'number' && !isNaN(value) && value > 0;
};

export const isNonNegativeNumber = (value: unknown): boolean => {
    return typeof value === 'number' && !isNaN(value) && value >= 0;
};
