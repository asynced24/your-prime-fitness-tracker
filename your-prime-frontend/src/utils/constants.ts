export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080';

export const API_ENDPOINTS = {
    WORKOUTS: '/api/workouts',
    WORKOUTS_TODAY: '/api/workouts/today',
    PROGRESSION: '/api/progression',
    PROGRESSION_WEEKLY: '/api/progression/weekly',
    PROGRESSION_CHART: '/api/progression/chart',
    PROGRESSION_VOLUME: '/api/progression/volume',
    PROGRESSION_RPE: '/api/progression/rpe-trend',
    COMBAT_SESSIONS: '/api/combat-sessions',
    COMBAT_RECENT: '/api/combat-sessions/recent',
    COMBAT_STATS: '/api/combat-sessions/stats',
    DASHBOARD_TODAY: '/api/dashboard/today',
    DASHBOARD_SUMMARY: '/api/dashboard/summary',
    DASHBOARD_DELOAD: '/api/dashboard/deload-status',
    DASHBOARD_STATS: '/api/dashboard/quick-stats',
} as const;

export const ROUTES = {
    HOME: '/',
    DAILY: '/daily',
    WEEKLY: '/weekly',
    PROGRESSION: '/progression',
    COMBAT: '/combat',
    SETTINGS: '/settings',
} as const;

export const MUSCLE_GROUPS = [
    'Chest',
    'Back',
    'Shoulders',
    'Biceps',
    'Triceps',
    'Legs',
    'Glutes',
    'Core',
    'Forearms',
    'Calves',
] as const;

export const EXERCISE_CATEGORIES = [
    'Compound',
    'Isolation',
    'Cardio',
    'Plyometric',
    'Stretching',
] as const;

export const EQUIPMENT_TYPES = [
    'Barbell',
    'Dumbbell',
    'Kettlebell',
    'Machine',
    'Cable',
    'Bodyweight',
    'Resistance Band',
    'Other',
] as const;

export const RPE_SCALE = [
    { value: 6, label: '6', description: 'Could do 4+ more reps' },
    { value: 7, label: '7', description: 'Could do 3 more reps' },
    { value: 7.5, label: '7.5', description: 'Could do 2-3 more reps' },
    { value: 8, label: '8', description: 'Could do 2 more reps' },
    { value: 8.5, label: '8.5', description: 'Could do 1-2 more reps' },
    { value: 9, label: '9', description: 'Could do 1 more rep' },
    { value: 9.5, label: '9.5', description: 'Maybe 1 more rep' },
    { value: 10, label: '10', description: 'Maximum effort' },
] as const;

export const INTENSITY_SCALE = [
    { value: 1, label: 'Very Light', color: 'bg-green-300' },
    { value: 2, label: 'Light', color: 'bg-green-400' },
    { value: 3, label: 'Light', color: 'bg-green-500' },
    { value: 4, label: 'Moderate', color: 'bg-blue-400' },
    { value: 5, label: 'Moderate', color: 'bg-blue-500' },
    { value: 6, label: 'Moderate', color: 'bg-yellow-400' },
    { value: 7, label: 'Hard', color: 'bg-yellow-500' },
    { value: 8, label: 'Hard', color: 'bg-orange-500' },
    { value: 9, label: 'Very Hard', color: 'bg-red-500' },
    { value: 10, label: 'Maximum', color: 'bg-red-600' },
] as const;

export const CHART_COLORS = {
    primary: '#0ea5e9',
    secondary: '#d946ef',
    success: '#22c55e',
    warning: '#f59e0b',
    danger: '#ef4444',
    chest: '#3b82f6',
    back: '#10b981',
    legs: '#8b5cf6',
    shoulders: '#f59e0b',
    arms: '#ec4899',
} as const;

export const DEFAULT_REST_TIME = 90;
export const RPE_THRESHOLD = 8.5;
export const VOLUME_INCREASE_THRESHOLD = 10;
export const DELOAD_TRIGGER_RPE = 9.0;
