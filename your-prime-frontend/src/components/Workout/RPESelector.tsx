import React, { useState } from 'react';
import { RPE_SCALE } from '../../utils/constants';

interface RPESelectorProps {
    value?: number;
    onChange: (rpe: number) => void;
    compact?: boolean;
}

export function RPESelector({ value, onChange, compact = false }: RPESelectorProps) {
    const [isOpen, setIsOpen] = useState(false);

    if (compact) {
        return (
            <div className="relative">
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className={`
            px-3 py-2 rounded-lg text-sm font-medium transition-colors
            ${value
                            ? 'bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400'
                            : 'bg-gray-100 dark:bg-dark-700 text-gray-500'
                        }
          `}
                >
                    {value ? `RPE ${value}` : 'RPE'}
                </button>

                {isOpen && (
                    <>
                        <div className="fixed inset-0 z-10" onClick={() => setIsOpen(false)} />
                        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 z-20 bg-white dark:bg-dark-800 rounded-xl shadow-xl p-3 border border-gray-200 dark:border-dark-700">
                            <div className="grid grid-cols-4 gap-2 min-w-[200px]">
                                {RPE_SCALE.map((rpe) => (
                                    <button
                                        key={rpe.value}
                                        onClick={() => {
                                            onChange(rpe.value);
                                            setIsOpen(false);
                                        }}
                                        className={`
                      px-3 py-2 rounded-lg text-sm font-medium transition-colors
                      ${value === rpe.value
                                                ? 'bg-primary-500 text-white'
                                                : 'bg-gray-100 dark:bg-dark-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-dark-600'
                                            }
                    `}
                                    >
                                        {rpe.label}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </>
                )}
            </div>
        );
    }

    return (
        <div className="space-y-3">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Rate of Perceived Exertion (RPE)
            </label>
            <div className="grid grid-cols-4 gap-2">
                {RPE_SCALE.map((rpe) => (
                    <button
                        key={rpe.value}
                        onClick={() => onChange(rpe.value)}
                        className={`
              p-3 rounded-xl text-center transition-all duration-200
              ${value === rpe.value
                                ? 'bg-gradient-to-br from-primary-500 to-primary-600 text-white shadow-lg scale-105'
                                : 'bg-gray-100 dark:bg-dark-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-dark-600'
                            }
            `}
                    >
                        <p className="text-lg font-bold">{rpe.label}</p>
                        <p className="text-xs opacity-80 truncate">{rpe.description}</p>
                    </button>
                ))}
            </div>

            {value && (
                <div className="p-4 rounded-xl bg-primary-50 dark:bg-primary-900/20 border border-primary-200 dark:border-primary-800">
                    <p className="text-sm text-primary-700 dark:text-primary-300">
                        <span className="font-bold">RPE {value}:</span> {RPE_SCALE.find(r => r.value === value)?.description}
                    </p>
                </div>
            )}
        </div>
    );
}

export default RPESelector;
