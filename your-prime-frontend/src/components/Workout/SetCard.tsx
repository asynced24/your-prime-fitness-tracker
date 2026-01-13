import React from 'react';
import { SetRecord } from '../../types';
import { formatWeight, getRpeColor, getRpeBgColor } from '../../utils/formatters';

interface SetCardProps {
    set: SetRecord;
    index: number;
    onEdit?: (set: SetRecord) => void;
    onDelete?: (setId: number) => void;
}

export function SetCard({ set, index, onEdit, onDelete }: SetCardProps) {
    return (
        <div className="flex items-center gap-4 p-3 rounded-xl bg-gray-50 dark:bg-dark-700 hover:bg-gray-100 dark:hover:bg-dark-600 transition-colors group">
            {/* Set Number */}
            <div className="w-8 h-8 rounded-full bg-gray-200 dark:bg-dark-600 flex items-center justify-center text-sm font-bold text-gray-600 dark:text-gray-300">
                {index + 1}
            </div>

            {/* Weight */}
            <div className="flex-1 text-center">
                <p className="text-lg font-bold text-gray-900 dark:text-white">{set.weight}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">lbs</p>
            </div>

            {/* Separator */}
            <span className="text-gray-400">×</span>

            {/* Reps */}
            <div className="flex-1 text-center">
                <p className="text-lg font-bold text-gray-900 dark:text-white">{set.reps}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">reps</p>
            </div>

            {/* RPE */}
            {set.rpe !== undefined && (
                <div className={`px-3 py-1 rounded-lg text-sm font-bold text-white ${getRpeBgColor(set.rpe)}`}>
                    RPE {set.rpe}
                </div>
            )}

            {/* Volume */}
            <div className="text-right min-w-[60px]">
                <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                    {(set.weight * set.reps).toLocaleString()}
                </p>
                <p className="text-xs text-gray-400 dark:text-gray-500">vol</p>
            </div>

            {/* Actions */}
            <div className="opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
                {onEdit && (
                    <button
                        onClick={() => onEdit(set)}
                        className="p-1 rounded text-gray-400 hover:text-primary-500"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                        </svg>
                    </button>
                )}
                {onDelete && (
                    <button
                        onClick={() => onDelete(set.id!)}
                        className="p-1 rounded text-gray-400 hover:text-red-500"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                )}
            </div>
        </div>
    );
}

export default SetCard;
