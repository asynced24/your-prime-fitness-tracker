import React from 'react';
import { INTENSITY_SCALE } from '../../utils/constants';

interface IntensityScaleProps {
    value: number;
    onChange: (value: number) => void;
    showLabels?: boolean;
}

export function IntensityScale({ value, onChange, showLabels = true }: IntensityScaleProps) {
    return (
        <div className="space-y-3">
            <div className="flex gap-1">
                {INTENSITY_SCALE.map((level) => (
                    <button
                        key={level.value}
                        type="button"
                        onClick={() => onChange(level.value)}
                        className={`
              flex-1 h-10 rounded-lg transition-all duration-200
              ${value >= level.value ? level.color : 'bg-gray-200 dark:bg-dark-700'}
              ${value === level.value ? 'ring-2 ring-white ring-offset-2 ring-offset-gray-100 dark:ring-offset-dark-800 scale-110 z-10' : ''}
              hover:scale-105
            `}
                        title={`${level.value}: ${level.label}`}
                    />
                ))}
            </div>

            {showLabels && (
                <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 px-1">
                    <span>Light</span>
                    <span>Moderate</span>
                    <span>Hard</span>
                    <span>Max</span>
                </div>
            )}

            <div className="text-center">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gray-100 dark:bg-dark-700">
                    <span className="text-2xl font-bold text-gray-900 dark:text-white">{value}</span>
                    <span className="text-sm text-gray-500 dark:text-gray-400">
                        / 10 - {INTENSITY_SCALE[value - 1]?.label}
                    </span>
                </span>
            </div>
        </div>
    );
}

export default IntensityScale;
