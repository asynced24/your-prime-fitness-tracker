import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { ProgressionChartData } from '../../types';
import { CHART_COLORS } from '../../utils/constants';
import { formatVolume } from '../../utils/formatters';

interface ProgressionChartProps {
    data?: ProgressionChartData[];
    loading?: boolean;
}

const mockData: ProgressionChartData[] = [
    { label: 'Week 1', date: '2025-12-09', volume: 35000, rpe: 6.8, changePercent: 0 },
    { label: 'Week 2', date: '2025-12-16', volume: 37500, rpe: 7.0, changePercent: 7.14 },
    { label: 'Week 3', date: '2025-12-23', volume: 38200, rpe: 7.2, changePercent: 1.87 },
    { label: 'Week 4', date: '2025-12-30', volume: 40000, rpe: 7.5, changePercent: 4.71 },
    { label: 'Week 5', date: '2026-01-06', volume: 42500, rpe: 7.3, changePercent: 6.25 },
    { label: 'Week 6', date: '2026-01-13', volume: 44000, rpe: 7.8, changePercent: 3.53 },
    { label: 'Week 7', date: '2026-01-20', volume: 41000, rpe: 6.5, changePercent: -6.82 },
    { label: 'Week 8', date: '2026-01-27', volume: 45000, rpe: 7.2, changePercent: 9.76 },
];

export function ProgressionChart({ data = mockData, loading = false }: ProgressionChartProps) {
    if (loading) {
        return (
            <div className="bg-white dark:bg-dark-800 rounded-2xl p-6 shadow-lg">
                <div className="h-80 flex items-center justify-center">
                    <div className="animate-spin h-8 w-8 border-4 border-primary-500 border-t-transparent rounded-full" />
                </div>
            </div>
        );
    }

    return (
        <div className="bg-white dark:bg-dark-800 rounded-2xl p-6 shadow-lg">
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white">Training Progression</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Volume and RPE over time</p>
                </div>
                <div className="flex items-center gap-4 text-sm">
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: CHART_COLORS.primary }} />
                        <span className="text-gray-600 dark:text-gray-300">Volume</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: CHART_COLORS.secondary }} />
                        <span className="text-gray-600 dark:text-gray-300">RPE</span>
                    </div>
                </div>
            </div>

            <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.3} />
                        <XAxis
                            dataKey="label"
                            tick={{ fill: '#9CA3AF', fontSize: 12 }}
                            tickLine={{ stroke: '#4B5563' }}
                        />
                        <YAxis
                            yAxisId="left"
                            tick={{ fill: '#9CA3AF', fontSize: 12 }}
                            tickLine={{ stroke: '#4B5563' }}
                            tickFormatter={(value) => formatVolume(value)}
                        />
                        <YAxis
                            yAxisId="right"
                            orientation="right"
                            domain={[5, 10]}
                            tick={{ fill: '#9CA3AF', fontSize: 12 }}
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
                            formatter={(value: number, name: string) => [
                                name === 'Volume' ? formatVolume(value) : value.toFixed(1),
                                name
                            ]}
                        />
                        <Line
                            yAxisId="left"
                            type="monotone"
                            dataKey="volume"
                            name="Volume"
                            stroke={CHART_COLORS.primary}
                            strokeWidth={3}
                            dot={{ fill: CHART_COLORS.primary, strokeWidth: 2, r: 4 }}
                            activeDot={{ r: 6, strokeWidth: 0 }}
                        />
                        <Line
                            yAxisId="right"
                            type="monotone"
                            dataKey="rpe"
                            name="RPE"
                            stroke={CHART_COLORS.secondary}
                            strokeWidth={3}
                            dot={{ fill: CHART_COLORS.secondary, strokeWidth: 2, r: 4 }}
                            activeDot={{ r: 6, strokeWidth: 0 }}
                        />
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}

export default ProgressionChart;
