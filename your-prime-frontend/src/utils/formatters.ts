export const formatWeight = (weight: number, unit: 'kg' | 'lbs' = 'lbs'): string => {
    return `${weight.toFixed(1)} ${unit}`;
};

export const formatVolume = (volume: number): string => {
    if (volume >= 1000000) {
        return `${(volume / 1000000).toFixed(1)}M`;
    }
    if (volume >= 1000) {
        return `${(volume / 1000).toFixed(1)}K`;
    }
    return volume.toFixed(0);
};

export const formatRpe = (rpe: number): string => {
    return rpe.toFixed(1);
};

export const formatPercentage = (value: number, decimals: number = 1): string => {
    const sign = value >= 0 ? '+' : '';
    return `${sign}${value.toFixed(decimals)}%`;
};

export const formatNumber = (num: number): string => {
    return new Intl.NumberFormat('en-US').format(num);
};

export const formatCalories = (calories: number): string => {
    return `${formatNumber(calories)} kcal`;
};

export const formatDuration = (minutes: number): string => {
    if (minutes < 60) {
        return `${minutes}min`;
    }
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return mins > 0 ? `${hours}h ${mins}min` : `${hours}h`;
};

export const formatTime = (time: string): string => {
    // Expects time in HH:MM format
    return time;
};

export const getRpeColor = (rpe: number): string => {
    if (rpe <= 5) return 'text-green-500';
    if (rpe <= 7) return 'text-yellow-500';
    if (rpe <= 8.5) return 'text-orange-500';
    return 'text-red-500';
};

export const getRpeBgColor = (rpe: number): string => {
    if (rpe <= 5) return 'bg-green-500';
    if (rpe <= 7) return 'bg-yellow-500';
    if (rpe <= 8.5) return 'bg-orange-500';
    return 'bg-red-500';
};

export const getIntensityColor = (intensity: number): string => {
    if (intensity <= 3) return 'text-green-500';
    if (intensity <= 5) return 'text-blue-500';
    if (intensity <= 7) return 'text-yellow-500';
    if (intensity <= 9) return 'text-orange-500';
    return 'text-red-500';
};

export const getIntensityBgColor = (intensity: number): string => {
    if (intensity <= 3) return 'bg-green-500';
    if (intensity <= 5) return 'bg-blue-500';
    if (intensity <= 7) return 'bg-yellow-500';
    if (intensity <= 9) return 'bg-orange-500';
    return 'bg-red-500';
};

export const getVolumeChangeColor = (change: number): string => {
    if (change > 0) return 'text-green-500';
    if (change < 0) return 'text-red-500';
    return 'text-gray-500';
};

export const truncateText = (text: string, maxLength: number): string => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength - 3) + '...';
};

export const capitalizeFirst = (str: string): string => {
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
};

export const pluralize = (count: number, singular: string, plural?: string): string => {
    if (count === 1) return `${count} ${singular}`;
    return `${count} ${plural || singular + 's'}`;
};
