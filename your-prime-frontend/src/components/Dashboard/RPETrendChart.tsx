import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { RPETrendData } from '../../types';
import { CHART_COLORS } from '../../utils/constants';

interface RPETrendChartProps {
    data?: RPETrendData[];
    loading?: boolean;
}

const mockData: RPETrendData[] = [
    { label: 'Week 1', date: '2025-12-09', average: 6.8, max: 8.5, min: 5.5 },
    { label: 'Week 2', date: '2025-12-16', average: 7.0, max: 8.0, min: 6.0 },
    { label: 'Week 3', date: '2025-12-23', average: 7.2, max: 9.0, min: 5.5 },
    { label: 'Week 4', date: '2025-12-30', average: 7.5, max: 9.5, min: 6.0 },
    { label: 'Week 5', date: '2026-01-06', average: 7.3, max: 8.5, min: 6.5 },
    { label: 'Week 6', date: '2026-01-13', average: 7.8, max: 9.5, min: 6.0 },
    { label: 'Week 7', date: '2026-01-20', average: 6.5, max: 7.5, min: 5.5 },
    { label: 'Week 8', date: '2026-01-27', average: 7.2, max: 9.0, min: 6.0 },
];

export function RPETrendChart({ data = mockData, loading = false }: RPETrendChartProps) {
    if (loading) {
        return (
            <div className="bg-white dark:bg-dark-800 rounded-2xl p-6 shadow-lg">
                <div className="h-64 flex items-center justify-center">
                    <div className="animate-spin h-8 w-8 border-4 border-primary-500 border-t-transparent rounded-full" />
                </div>
            </div>
        );
    }

    const latestRpe = data[data.length - 1]?.average || 0;
    const rpeColor = latestRpe >= 8.5 ? 'text-red-500' : latestRpe >= 7 ? 'text-yellow-500' : 'text-green-500';

    return (
        <div className="bg-white dark:bg-dark-800 rounded-2xl p-6 shadow-lg">
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white">RPE Trend</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Rating of Perceived Exertion</p>
                </div>
                <div className="text-right">
                    <p className={`text-2xl font-bold ${rpeColor}`}>{latestRpe.toFixed(1)}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Current Avg</p>
                </div>
            </div>

            <div className="h-48">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                        <defs>
                            <linearGradient id="rpeGradient" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor={CHART_COLORS.warning} stopOpacity={0.3} />
                                <stop offset="95%" stopColor={CHART_COLORS.warning} stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.3} />
                        <XAxis
                            dataKey="label"
                            tick={{ fill: '#9CA3AF', fontSize: 10 }}
                            tickLine={{ stroke: '#4B5563' }}
                        />
                        <YAxis
                            domain={[5, 10]}
                            tick={{ fill: '#9CA3AF', fontSize: 10 }}
                            tickLine={{ stroke: '#4B5563' }}
                        />
                        <Tooltip
                            contentStyle={{
                                backgroundColor: '#1F2937',
                                border: 'none',
                                borderRadius: '12px',
                                boxShadow: '0 10px 40px rgba(0,0,0,0.3)',
                            }}
                            labelStyle={{ color: '#F9FAFB', fontWeight: 600 }}
                            itemStyle={{ color: '#D1D5DB' }}
                        />
                        <Area
                            type="monotone"
                            dataKey="average"
                            name="Average RPE"
                            stroke={CHART_COLORS.warning}
                            strokeWidth={2}
                            fill="url(#rpeGradient)"
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>

            {/* RPE Scale Legend */}
            <div className="mt-4 flex justify-between text-xs text-gray-500 dark:text-gray-400">
                <span className="text-green-500">6-7: Easy</span>
                <span className="text-yellow-500">7-8: Moderate</span>
                <span className="text-orange-500">8-9: Hard</span>
                <span className="text-red-500">9-10: Max</span>
            </div>
        </div>
    );
}

export default RPETrendChart;
