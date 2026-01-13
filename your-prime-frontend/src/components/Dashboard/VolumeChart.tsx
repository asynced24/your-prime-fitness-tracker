import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { VolumeChartData } from '../../types';
import { CHART_COLORS } from '../../utils/constants';
import { formatVolume } from '../../utils/formatters';

interface VolumeChartProps {
    data?: VolumeChartData[];
    loading?: boolean;
}

const mockData: VolumeChartData[] = [
    { label: 'Week 1', date: '2025-12-09', chest: 8500, back: 7200, legs: 12000, shoulders: 4500, arms: 3200 },
    { label: 'Week 2', date: '2025-12-16', chest: 9000, back: 7800, legs: 13000, shoulders: 4800, arms: 3400 },
    { label: 'Week 3', date: '2025-12-23', chest: 8800, back: 8000, legs: 12500, shoulders: 5000, arms: 3600 },
    { label: 'Week 4', date: '2025-12-30', chest: 9500, back: 8500, legs: 14000, shoulders: 5200, arms: 3800 },
    { label: 'Week 5', date: '2026-01-06', chest: 10000, back: 9000, legs: 15000, shoulders: 5500, arms: 4000 },
    { label: 'Week 6', date: '2026-01-13', chest: 10500, back: 9500, legs: 15500, shoulders: 5800, arms: 4200 },
    { label: 'Week 7', date: '2026-01-20', chest: 8000, back: 7000, legs: 11000, shoulders: 4000, arms: 3000 },
    { label: 'Week 8', date: '2026-01-27', chest: 11000, back: 10000, legs: 16000, shoulders: 6000, arms: 4500 },
];

export function VolumeChart({ data = mockData, loading = false }: VolumeChartProps) {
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
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white">Volume by Muscle Group</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Weekly training volume breakdown</p>
                </div>
            </div>

            <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.3} />
                        <XAxis
                            dataKey="label"
                            tick={{ fill: '#9CA3AF', fontSize: 12 }}
                            tickLine={{ stroke: '#4B5563' }}
                        />
                        <YAxis
                            tick={{ fill: '#9CA3AF', fontSize: 12 }}
                            tickLine={{ stroke: '#4B5563' }}
                            tickFormatter={(value) => formatVolume(value)}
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
                            formatter={(value: number) => [formatVolume(value), '']}
                        />
                        <Legend
                            wrapperStyle={{ paddingTop: '20px' }}
                            formatter={(value) => <span className="text-gray-400 text-sm capitalize">{value}</span>}
                        />
                        <Bar dataKey="chest" name="Chest" fill={CHART_COLORS.chest} radius={[4, 4, 0, 0]} />
                        <Bar dataKey="back" name="Back" fill={CHART_COLORS.back} radius={[4, 4, 0, 0]} />
                        <Bar dataKey="legs" name="Legs" fill={CHART_COLORS.legs} radius={[4, 4, 0, 0]} />
                        <Bar dataKey="shoulders" name="Shoulders" fill={CHART_COLORS.shoulders} radius={[4, 4, 0, 0]} />
                        <Bar dataKey="arms" name="Arms" fill={CHART_COLORS.arms} radius={[4, 4, 0, 0]} />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}

export default VolumeChart;
