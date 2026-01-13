import {
    ProgressionChartData,
    VolumeChartData,
    RPETrendData,
    WeeklyProgressionResponse,
    ProgressionSummary
} from '../../types';

const generateMockProgressionData = (weeks: number): ProgressionChartData[] => {
    const data: ProgressionChartData[] = [];
    let volume = 35000;

    for (let i = weeks - 1; i >= 0; i--) {
        const date = new Date();
        date.setDate(date.getDate() - i * 7);
        const change = (Math.random() - 0.3) * 3000;
        volume += change;

        data.push({
            label: `Week ${weeks - i}`,
            date: date.toISOString().split('T')[0],
            volume: Math.round(volume),
            rpe: 6.5 + Math.random() * 2,
            changePercent: (change / (volume - change)) * 100,
        });
    }
    return data;
};

const generateMockVolumeData = (weeks: number): VolumeChartData[] => {
    const data: VolumeChartData[] = [];

    for (let i = weeks - 1; i >= 0; i--) {
        const date = new Date();
        date.setDate(date.getDate() - i * 7);

        data.push({
            label: `Week ${weeks - i}`,
            date: date.toISOString().split('T')[0],
            chest: 8000 + Math.random() * 4000,
            back: 7500 + Math.random() * 3500,
            legs: 10000 + Math.random() * 5000,
            shoulders: 4000 + Math.random() * 2000,
            arms: 3000 + Math.random() * 1500,
        });
    }
    return data;
};

const generateMockRPETrend = (weeks: number): RPETrendData[] => {
    const data: RPETrendData[] = [];

    for (let i = weeks - 1; i >= 0; i--) {
        const date = new Date();
        date.setDate(date.getDate() - i * 7);
        const avg = 6.5 + Math.random() * 2;

        data.push({
            label: `Week ${weeks - i}`,
            date: date.toISOString().split('T')[0],
            average: avg,
            max: avg + 1 + Math.random(),
            min: avg - 1 - Math.random() * 0.5,
        });
    }
    return data;
};

export const progressionService = {
    async getWeeklyProgression(): Promise<WeeklyProgressionResponse> {
        await delay(300);
        const today = new Date();
        const weekStart = new Date(today);
        weekStart.setDate(today.getDate() - today.getDay() + 1);

        return {
            weekNumber: getWeekNumber(today),
            year: today.getFullYear(),
            weekStart: weekStart.toISOString().split('T')[0],
            weekEnd: today.toISOString().split('T')[0],
            totalVolume: 45000,
            previousVolume: 42000,
            volumeChange: 3000,
            volumeChangePercent: 7.14,
            averageRpe: 7.2,
            previousRpe: 6.8,
            rpeChange: 0.4,
            totalSets: 48,
            totalReps: 420,
            workoutsCompleted: 5,
            combatSessions: 2,
            trainingMinutes: 480,
        };
    },

    async getProgressionChart(weeks: number = 8): Promise<ProgressionChartData[]> {
        await delay(300);
        return generateMockProgressionData(weeks);
    },

    async getVolumeChart(weeks: number = 8): Promise<VolumeChartData[]> {
        await delay(300);
        return generateMockVolumeData(weeks);
    },

    async getRPETrend(weeks: number = 8): Promise<RPETrendData[]> {
        await delay(300);
        return generateMockRPETrend(weeks);
    },

    async getSummary(): Promise<ProgressionSummary> {
        await delay(200);
        return {
            currentVolume: 45000,
            previousVolume: 42000,
            changePercent: 7.1,
            averageRpe: 7.2,
            progressionRate: 3.5,
            isStalling: false,
            isProgressing: true,
        };
    },
};

function delay(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
}

function getWeekNumber(date: Date): number {
    const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
    const dayNum = d.getUTCDay() || 7;
    d.setUTCDate(d.getUTCDate() + 4 - dayNum);
    const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
    return Math.ceil((((d.getTime() - yearStart.getTime()) / 86400000) + 1) / 7);
}

export default progressionService;
