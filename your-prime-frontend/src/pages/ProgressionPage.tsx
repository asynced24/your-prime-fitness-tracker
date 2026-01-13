import React, { useState } from 'react';
import { ProgressionChart } from '../components/Dashboard/ProgressionChart';
import { VolumeChart } from '../components/Dashboard/VolumeChart';
import { RPETrendChart } from '../components/Dashboard/RPETrendChart';
import { DeloadAlert } from '../components/Dashboard/DeloadAlert';
import { useProgression } from '../hooks/useProgression';
import { formatVolume, formatPercentage } from '../utils/formatters';

export function ProgressionPage() {
    const [weeksToShow, setWeeksToShow] = useState(8);
    const { chartData, volumeData, rpeTrend, summary, weeklyData, loading } = useProgression(weeksToShow);

    return (
        <div className="space-y-6 animate-fade-in">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Progression</h1>
                    <p className="text-gray-500 dark:text-gray-400 mt-1">
                        Track your strength and volume gains over time
                    </p>
                </div>
                <div className="flex gap-2">
                    {[4, 8, 12].map((weeks) => (
                        <button
                            key={weeks}
                            onClick={() => setWeeksToShow(weeks)}
                            className={`px-4 py-2 rounded-xl font-medium transition-colors ${weeksToShow === weeks
                                    ? 'bg-primary-500 text-white'
                                    : 'bg-gray-100 dark:bg-dark-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-dark-600'
                                }`}
                        >
                            {weeks}W
                        </button>
                    ))}
                </div>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
                <SummaryCard
                    label="Current Volume"
                    value={formatVolume(summary?.currentVolume || 45000)}
                    trend={summary?.changePercent}
                />
                <SummaryCard
                    label="Previous Volume"
                    value={formatVolume(summary?.previousVolume || 42000)}
                />
                <SummaryCard
                    label="Avg RPE"
                    value={summary?.averageRpe?.toFixed(1) || "7.2"}
                    highlight={(summary?.averageRpe || 0) >= 8}
                />
                <SummaryCard
                    label="Progression Rate"
                    value={`${(summary?.progressionRate || 3.5).toFixed(1)}%`}
                    subtitle="per week"
                />
                <SummaryCard
                    label="Status"
                    value={summary?.isProgressing ? "Progressing" : summary?.isStalling ? "Stalling" : "Stable"}
                    status={summary?.isProgressing ? 'good' : summary?.isStalling ? 'warning' : 'neutral'}
                />
            </div>

            {/* Deload Alert */}
            <DeloadAlert />

            {/* Main Progression Chart */}
            <ProgressionChart data={chartData} loading={loading} />

            {/* Volume by Muscle Group */}
            <VolumeChart data={volumeData} loading={loading} />

            {/* RPE Trend */}
            <div className="grid lg:grid-cols-2 gap-6">
                <RPETrendChart data={rpeTrend} loading={loading} />

                {/* Insights */}
                <div className="bg-white dark:bg-dark-800 rounded-2xl p-6 shadow-lg">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Insights</h3>
                    <div className="space-y-4">
                        <InsightItem
                            icon="📈"
                            title="Volume Trending Up"
                            description="Your training volume has increased 7.1% this week. Great progress!"
                            type="positive"
                        />
                        <InsightItem
                            icon="⚡"
                            title="RPE in Target Range"
                            description="Average RPE of 7.2 is ideal for progressive overload."
                            type="positive"
                        />
                        <InsightItem
                            icon="🎯"
                            title="Chest Volume Low"
                            description="Consider adding more chest exercises to balance your training."
                            type="suggestion"
                        />
                        <InsightItem
                            icon="💤"
                            title="Recovery Tip"
                            description="You've trained 5 days this week. Ensure adequate rest."
                            type="info"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}

interface SummaryCardProps {
    label: string;
    value: string;
    trend?: number;
    subtitle?: string;
    highlight?: boolean;
    status?: 'good' | 'warning' | 'neutral';
}

function SummaryCard({ label, value, trend, subtitle, highlight, status }: SummaryCardProps) {
    const statusColors = {
        good: 'text-green-500',
        warning: 'text-yellow-500',
        neutral: 'text-gray-500',
    };

    return (
        <div className="bg-white dark:bg-dark-800 rounded-2xl p-4 shadow-lg">
            <p className="text-sm text-gray-500 dark:text-gray-400">{label}</p>
            <p className={`text-2xl font-bold mt-1 ${highlight ? 'text-orange-500' :
                    status ? statusColors[status] :
                        'text-gray-900 dark:text-white'
                }`}>
                {value}
            </p>
            {trend !== undefined && (
                <p className={`text-sm ${trend >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                    {formatPercentage(trend)}
                </p>
            )}
            {subtitle && (
                <p className="text-xs text-gray-400 dark:text-gray-500">{subtitle}</p>
            )}
        </div>
    );
}

interface InsightItemProps {
    icon: string;
    title: string;
    description: string;
    type: 'positive' | 'warning' | 'suggestion' | 'info';
}

function InsightItem({ icon, title, description, type }: InsightItemProps) {
    const typeColors = {
        positive: 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800',
        warning: 'bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-800',
        suggestion: 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800',
        info: 'bg-gray-50 dark:bg-dark-700 border-gray-200 dark:border-dark-600',
    };

    return (
        <div className={`p-4 rounded-xl border ${typeColors[type]}`}>
            <div className="flex items-start gap-3">
                <span className="text-xl">{icon}</span>
                <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">{title}</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{description}</p>
                </div>
            </div>
        </div>
    );
}

export default ProgressionPage;
