const PREFERENCES_KEY = 'your_prime_preferences';

export interface UserPreferences {
    theme: 'light' | 'dark' | 'system';
    weightUnit: 'kg' | 'lbs';
    notifications: boolean;
    defaultRestTime: number;
    showRpeGuide: boolean;
    compactView: boolean;
}

const defaultPreferences: UserPreferences = {
    theme: 'dark',
    weightUnit: 'lbs',
    notifications: true,
    defaultRestTime: 90,
    showRpeGuide: true,
    compactView: false,
};

export const preferenceStorage = {
    getPreferences: (): UserPreferences => {
        try {
            const stored = localStorage.getItem(PREFERENCES_KEY);
            if (stored) {
                return { ...defaultPreferences, ...JSON.parse(stored) };
            }
        } catch (error) {
            console.error('Error reading preferences:', error);
        }
        return defaultPreferences;
    },

    setPreferences: (preferences: Partial<UserPreferences>): void => {
        try {
            const current = preferenceStorage.getPreferences();
            const updated = { ...current, ...preferences };
            localStorage.setItem(PREFERENCES_KEY, JSON.stringify(updated));
        } catch (error) {
            console.error('Error saving preferences:', error);
        }
    },

    getTheme: (): 'light' | 'dark' | 'system' => {
        return preferenceStorage.getPreferences().theme;
    },

    setTheme: (theme: 'light' | 'dark' | 'system'): void => {
        preferenceStorage.setPreferences({ theme });
    },

    getWeightUnit: (): 'kg' | 'lbs' => {
        return preferenceStorage.getPreferences().weightUnit;
    },

    setWeightUnit: (unit: 'kg' | 'lbs'): void => {
        preferenceStorage.setPreferences({ weightUnit: unit });
    },

    clearPreferences: (): void => {
        localStorage.removeItem(PREFERENCES_KEY);
    },

    resetToDefaults: (): void => {
        localStorage.setItem(PREFERENCES_KEY, JSON.stringify(defaultPreferences));
    },
};

export default preferenceStorage;
