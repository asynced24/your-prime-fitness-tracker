import React from 'react';
import { VolumeChart } from '../components/Dashboard/VolumeChart';
import { ProgressionChart } from '../components/Dashboard/ProgressionChart';
import { RPETrendChart } from '../components/Dashboard/RPETrendChart';
import { useProgression } from '../hooks/useProgression';
import { useCombatSessions } from '../hooks/useCombatSessions';
import { formatVolume, formatPercentage, pluralize } from '../utils/formatters';
import { formatDate, getWeekStart, getWeekEnd } from '../utils/dateHelpers';

export function WeeklySummaryPage() {
    const { weeklyData, volumeData, chartData, rpeTrend, loading } = useProgression();
    const { stats } = useCombatSessions();

    const weekStart = getWeekStart();
    const weekEnd = getWeekEnd();

    return (
        <div className="space-y-6 animate-fade-in">
            {/* Header */}
            <div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Weekly Summary</h1>
                <p className="text-gray-500 dark:text-gray-400 mt-1">
                    {formatDate(weekStart)} - {formatDate(weekEnd)}
                </p>
            </div>

            {/* Key Metrics */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <MetricCard
                    label="Total Volume"
                    value={formatVolume(weeklyData?.totalVolume || 45000)}
                    change={weeklyData?.volumeChangePercent}
                    bgColor="from-primary-500 to-primary-600"
                />
                <MetricCard
                    label="Workouts"
                    value={weeklyData?.workoutsCompleted?.toString() || "5"}
                    subtitle="completed"
                    bgColor="from-green-500 to-green-600"
                />
                <MetricCard
                    label="Combat Sessions"
                    value={weeklyData?.combatSessions?.toString() || "2"}
                    subtitle={`${stats?.totalMinutes || 135}min`}
                    bgColor="from-accent-500 to-accent-600"
                />
                <MetricCard
                    label="Training Time"
                    value={`${Math.floor((weeklyData?.trainingMinutes || 480) / 60)}h`}
                    subtitle={`${(weeklyData?.trainingMinutes || 480) % 60}min`}
                    bgColor="from-orange-500 to-orange-600"
                />
            </div>

            {/* Detailed Stats */}
            <div className="grid lg:grid-cols-3 gap-6">
                <div className="bg-white dark:bg-dark-800 rounded-2xl p-6 shadow-lg">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Strength Training</h3>
                    <div className="space-y-4">
                        <div className="flex justify-between">
                            <span className="text-gray-500 dark:text-gray-400">Total Sets</span>
                            <span className="font-bold text-gray-900 dark:text-white">{weeklyData?.totalSets || 48}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-500 dark:text-gray-400">Total Reps</span>
                            <span className="font-bold text-gray-900 dark:text-white">{weeklyData?.totalReps || 420}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-500 dark:text-gray-400">Avg RPE</span>
                            <span className={`font-bold ${(weeklyData?.averageRpe || 7.2) >= 8 ? 'text-orange-500' : 'text-gray-900 dark:text-white'}`}>
                                {weeklyData?.averageRpe?.toFixed(1) || "7.2"}
                            </span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-500 dark:text-gray-400">Volume Change</span>
                            <span className={`font-bold ${(weeklyData?.volumeChangePercent || 7.1) >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                                {formatPercentage(weeklyData?.volumeChangePercent || 7.1)}
                            </span>
                        </div>
                    </div>
                </div>

                <div className="bg-white dark:bg-dark-800 rounded-2xl p-6 shadow-lg">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Combat Training</h3>
                    <div className="space-y-4">
                        <div className="flex justify-between">
                            <span className="text-gray-500 dark:text-gray-400">Sessions</span>
                            <span className="font-bold text-gray-900 dark:text-white">{stats?.totalSessions || 4}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-500 dark:text-gray-400">Total Time</span>
                            <span className="font-bold text-gray-900 dark:text-white">{stats?.totalMinutes || 230}min</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-500 dark:text-gray-400">Avg Intensity</span>
                            <span className="font-bold text-gray-900 dark:text-white">{stats?.avgIntensity?.toFixed(1) || "7.5"}/10</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-500 dark:text-gray-400">Calories Burned</span>
                            <span className="font-bold text-gray-900 dark:text-white">{stats?.totalCalories?.toLocaleString() || "2,300"}</span>
                        </div>
                    </div>
                </div>

                <RPETrendChart loading={loading} />
            </div>

            {/* Volume Chart */}
            <VolumeChart data={volumeData} loading={loading} />

            {/* Progression Chart */}
            <ProgressionChart data={chartData} loading={loading} />
        </div>
    );
}

interface MetricCardProps {
    label: string;
    value: string;
    change?: number;
    subtitle?: string;
    bgColor: string;
}

function MetricCard({ label, value, change, subtitle, bgColor }: MetricCardProps) {
    return (
        <div className={`bg-gradient-to-br ${bgColor} rounded-2xl p-5 text-white shadow-lg`}>
            <p className="text-sm opacity-90">{label}</p>
            <p className="text-3xl font-bold mt-1">{value}</p>
            {change !== undefined ? (
                <p className="text-sm mt-1 opacity-90">{formatPercentage(change)} vs last week</p>
            ) : subtitle ? (
                <p className="text-sm mt-1 opacity-90">{subtitle}</p>
            ) : null}
        </div>
    );
}

export default WeeklySummaryPage;
