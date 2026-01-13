import React from 'react';
import { DailyView } from '../components/Dashboard/DailyView';
import { ProgressionChart } from '../components/Dashboard/ProgressionChart';
import { RPETrendChart } from '../components/Dashboard/RPETrendChart';
import { DeloadAlert } from '../components/Dashboard/DeloadAlert';
import { formatVolume, formatPercentage } from '../utils/formatters';
import { useWorkouts } from '../hooks/useWorkouts';
import { useProgression } from '../hooks/useProgression';
import { useCombatSessions } from '../hooks/useCombatSessions';

export function HomePage() {
    const { workouts, loading: workoutsLoading } = useWorkouts();
    const { summary, chartData, loading: progressionLoading } = useProgression();
    const { stats, loading: combatLoading } = useCombatSessions();

    return (
        <div className="space-y-6 animate-fade-in">
            {/* Welcome Header */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                        Welcome back, John! 👋
                    </h1>
                    <p className="text-gray-500 dark:text-gray-400 mt-1">
                        You're making great progress. Keep pushing!
                    </p>
                </div>
                <div className="flex gap-3">
                    <button className="px-4 py-2 bg-gradient-to-r from-primary-500 to-primary-600 text-white rounded-xl font-semibold hover:from-primary-600 hover:to-primary-700 transition-all shadow-lg shadow-primary-500/25">
                        Start Workout
                    </button>
                </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard
                    title="Weekly Volume"
                    value={formatVolume(summary?.currentVolume || 45000)}
                    change={summary?.changePercent || 7.1}
                    icon="📊"
                />
                <StatCard
                    title="Workouts"
                    value="5"
                    subtitle="this week"
                    icon="💪"
                />
                <StatCard
                    title="Combat Sessions"
                    value={stats?.totalSessions?.toString() || "4"}
                    subtitle={`${stats?.totalMinutes || 230}min total`}
                    icon="🥊"
                />
                <StatCard
                    title="Avg RPE"
                    value={summary?.averageRpe?.toFixed(1) || "7.2"}
                    subtitle="Good intensity"
                    icon="🔥"
                    highlight={summary?.averageRpe && summary.averageRpe >= 8}
                />
            </div>

            {/* Deload Alert */}
            <DeloadAlert />

            {/* Charts Row */}
            <div className="grid lg:grid-cols-2 gap-6">
                <ProgressionChart data={chartData} loading={progressionLoading} />
                <RPETrendChart loading={progressionLoading} />
            </div>

            {/* Today's Schedule */}
            <DailyView />
        </div>
    );
}

interface StatCardProps {
    title: string;
    value: string;
    change?: number;
    subtitle?: string;
    icon: string;
    highlight?: boolean;
}

function StatCard({ title, value, change, subtitle, icon, highlight }: StatCardProps) {
    return (
        <div className="bg-white dark:bg-dark-800 rounded-2xl p-5 shadow-lg hover:shadow-xl transition-shadow">
            <div className="flex items-start justify-between mb-3">
                <span className="text-2xl">{icon}</span>
                {change !== undefined && (
                    <span className={`text-sm font-medium ${change >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                        {formatPercentage(change)}
                    </span>
                )}
            </div>
            <p className={`text-3xl font-bold ${highlight ? 'text-orange-500' : 'text-gray-900 dark:text-white'}`}>
                {value}
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                {subtitle || title}
            </p>
        </div>
    );
}

export default HomePage;
