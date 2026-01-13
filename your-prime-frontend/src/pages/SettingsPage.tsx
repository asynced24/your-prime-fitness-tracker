import React, { useState } from 'react';
import { Button } from '../components/Common/Button';
import { useTheme } from '../context/ThemeContext';
import { preferenceStorage, UserPreferences } from '../services/storage/preferenceStorage';

export function SettingsPage() {
    const { theme, setTheme } = useTheme();
    const [preferences, setPreferences] = useState<UserPreferences>(() =>
        preferenceStorage.getPreferences()
    );
    const [saved, setSaved] = useState(false);

    const handleSave = () => {
        preferenceStorage.setPreferences(preferences);
        setSaved(true);
        setTimeout(() => setSaved(false), 2000);
    };

    const updatePreference = <K extends keyof UserPreferences>(
        key: K,
        value: UserPreferences[K]
    ) => {
        setPreferences((prev) => ({ ...prev, [key]: value }));
        if (key === 'theme') {
            setTheme(value as 'light' | 'dark' | 'system');
        }
    };

    return (
        <div className="space-y-6 animate-fade-in max-w-3xl">
            {/* Header */}
            <div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Settings</h1>
                <p className="text-gray-500 dark:text-gray-400 mt-1">
                    Manage your account and app preferences
                </p>
            </div>

            {/* Profile Section */}
            <div className="bg-white dark:bg-dark-800 rounded-2xl p-6 shadow-lg">
                <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Profile</h2>
                <div className="flex items-center gap-4 mb-6">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white text-2xl font-bold">
                        JD
                    </div>
                    <div>
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white">John Doe</h3>
                        <p className="text-gray-500 dark:text-gray-400">athlete@yourprime.com</p>
                        <button className="text-primary-500 text-sm font-medium mt-1 hover:underline">
                            Change photo
                        </button>
                    </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            First Name
                        </label>
                        <input
                            type="text"
                            defaultValue="John"
                            className="w-full px-4 py-3 rounded-xl bg-gray-100 dark:bg-dark-700 border-0 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                            Last Name
                        </label>
                        <input
                            type="text"
                            defaultValue="Doe"
                            className="w-full px-4 py-3 rounded-xl bg-gray-100 dark:bg-dark-700 border-0 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500"
                        />
                    </div>
                </div>
            </div>

            {/* Appearance */}
            <div className="bg-white dark:bg-dark-800 rounded-2xl p-6 shadow-lg">
                <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Appearance</h2>

                <div className="mb-6">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                        Theme
                    </label>
                    <div className="flex gap-3">
                        {(['light', 'dark', 'system'] as const).map((t) => (
                            <button
                                key={t}
                                onClick={() => updatePreference('theme', t)}
                                className={`flex-1 p-4 rounded-xl border-2 transition-all ${preferences.theme === t
                                        ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                                        : 'border-gray-200 dark:border-dark-600 hover:border-gray-300 dark:hover:border-dark-500'
                                    }`}
                            >
                                <div className="text-2xl mb-2">
                                    {t === 'light' ? '☀️' : t === 'dark' ? '🌙' : '💻'}
                                </div>
                                <p className="font-medium text-gray-900 dark:text-white capitalize">{t}</p>
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Units & Preferences */}
            <div className="bg-white dark:bg-dark-800 rounded-2xl p-6 shadow-lg">
                <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Preferences</h2>

                <div className="space-y-6">
                    {/* Weight Unit */}
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="font-medium text-gray-900 dark:text-white">Weight Unit</p>
                            <p className="text-sm text-gray-500 dark:text-gray-400">Choose your preferred unit</p>
                        </div>
                        <div className="flex gap-2">
                            {(['kg', 'lbs'] as const).map((unit) => (
                                <button
                                    key={unit}
                                    onClick={() => updatePreference('weightUnit', unit)}
                                    className={`px-4 py-2 rounded-xl font-medium transition-colors ${preferences.weightUnit === unit
                                            ? 'bg-primary-500 text-white'
                                            : 'bg-gray-100 dark:bg-dark-700 text-gray-700 dark:text-gray-300'
                                        }`}
                                >
                                    {unit}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Default Rest Time */}
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="font-medium text-gray-900 dark:text-white">Default Rest Time</p>
                            <p className="text-sm text-gray-500 dark:text-gray-400">Seconds between sets</p>
                        </div>
                        <select
                            value={preferences.defaultRestTime}
                            onChange={(e) => updatePreference('defaultRestTime', parseInt(e.target.value))}
                            className="px-4 py-2 rounded-xl bg-gray-100 dark:bg-dark-700 border-0 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500"
                        >
                            {[60, 90, 120, 150, 180].map((time) => (
                                <option key={time} value={time}>{time}s</option>
                            ))}
                        </select>
                    </div>

                    {/* Notifications */}
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="font-medium text-gray-900 dark:text-white">Notifications</p>
                            <p className="text-sm text-gray-500 dark:text-gray-400">Receive workout reminders</p>
                        </div>
                        <button
                            onClick={() => updatePreference('notifications', !preferences.notifications)}
                            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${preferences.notifications ? 'bg-primary-500' : 'bg-gray-300 dark:bg-dark-600'
                                }`}
                        >
                            <span
                                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${preferences.notifications ? 'translate-x-6' : 'translate-x-1'
                                    }`}
                            />
                        </button>
                    </div>

                    {/* Show RPE Guide */}
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="font-medium text-gray-900 dark:text-white">RPE Guide</p>
                            <p className="text-sm text-gray-500 dark:text-gray-400">Show descriptions when selecting RPE</p>
                        </div>
                        <button
                            onClick={() => updatePreference('showRpeGuide', !preferences.showRpeGuide)}
                            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${preferences.showRpeGuide ? 'bg-primary-500' : 'bg-gray-300 dark:bg-dark-600'
                                }`}
                        >
                            <span
                                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${preferences.showRpeGuide ? 'translate-x-6' : 'translate-x-1'
                                    }`}
                            />
                        </button>
                    </div>
                </div>
            </div>

            {/* Save Button */}
            <div className="flex justify-end gap-4">
                {saved && (
                    <span className="flex items-center text-green-500 font-medium">
                        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        Saved!
                    </span>
                )}
                <Button onClick={handleSave}>Save Changes</Button>
            </div>
        </div>
    );
}

export default SettingsPage;
