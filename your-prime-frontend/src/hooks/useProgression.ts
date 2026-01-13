import { useState, useEffect, useCallback } from 'react';
import {
    ProgressionChartData,
    VolumeChartData,
    RPETrendData,
    WeeklyProgressionResponse,
    ProgressionSummary
} from '../types';
import { progressionService } from '../services/api/progressionService';

export function useProgression(weeks: number = 8) {
    const [weeklyData, setWeeklyData] = useState<WeeklyProgressionResponse | null>(null);
    const [chartData, setChartData] = useState<ProgressionChartData[]>([]);
    const [volumeData, setVolumeData] = useState<VolumeChartData[]>([]);
    const [rpeTrend, setRpeTrend] = useState<RPETrendData[]>([]);
    const [summary, setSummary] = useState<ProgressionSummary | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchAllData = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);

            const [weekly, chart, volume, rpe, summaryData] = await Promise.all([
                progressionService.getWeeklyProgression(),
                progressionService.getProgressionChart(weeks),
                progressionService.getVolumeChart(weeks),
                progressionService.getRPETrend(weeks),
                progressionService.getSummary(),
            ]);

            setWeeklyData(weekly);
            setChartData(chart);
            setVolumeData(volume);
            setRpeTrend(rpe);
            setSummary(summaryData);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to fetch progression data');
        } finally {
            setLoading(false);
        }
    }, [weeks]);

    useEffect(() => {
        fetchAllData();
    }, [fetchAllData]);

    const refreshData = useCallback(() => {
        fetchAllData();
    }, [fetchAllData]);

    const getLatestVolume = (): number => {
        if (chartData.length === 0) return 0;
        return chartData[chartData.length - 1].volume;
    };

    const getVolumeChange = (): number => {
        if (chartData.length < 2) return 0;
        const current = chartData[chartData.length - 1].volume;
        const previous = chartData[chartData.length - 2].volume;
        return ((current - previous) / previous) * 100;
    };

    const getAverageRpe = (): number => {
        if (rpeTrend.length === 0) return 0;
        return rpeTrend.reduce((sum, d) => sum + d.average, 0) / rpeTrend.length;
    };

    const isProgressing = (): boolean => {
        if (chartData.length < 3) return true;
        const recentChanges = chartData.slice(-3).map((d) => d.changePercent);
        return recentChanges.some((change) => change > 0);
    };

    return {
        weeklyData,
        chartData,
        volumeData,
        rpeTrend,
        summary,
        loading,
        error,
        refreshData,
        getLatestVolume,
        getVolumeChange,
        getAverageRpe,
        isProgressing,
    };
}

export default useProgression;
