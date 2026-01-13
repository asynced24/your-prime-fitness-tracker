import React from 'react';
import { Workout } from '../../types';
import { formatDuration, formatVolume } from '../../utils/formatters';
import { Button } from '../Common/Button';

interface WorkoutCompleteProps {
    workout: Workout;
    onClose: () => void;
    onViewDetails?: () => void;
}

export function WorkoutComplete({ workout, onClose, onViewDetails }: WorkoutCompleteProps) {
    const totalSets = workout.exercises.reduce((sum, ex) => sum + ex.sets.length, 0);
    const totalReps = workout.exercises.reduce((sum, ex) =>
        sum + ex.sets.reduce((s, set) => s + set.reps, 0), 0);
    const totalVolume = workout.exercises.reduce((sum, ex) =>
        sum + ex.sets.reduce((s, set) => s + (set.weight * set.reps), 0), 0);

    const duration = workout.startTime && workout.endTime
        ? calculateDuration(workout.startTime, workout.endTime)
        : 0;

    return (
        <div className="text-center">
            {/* Success Animation */}
            <div className="mb-6">
                <div className="w-24 h-24 mx-auto bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center shadow-xl shadow-green-500/30 animate-pulse-slow">
                    <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                </div>
            </div>

            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                Workout Complete! 💪
            </h2>
            <p className="text-gray-500 dark:text-gray-400 mb-8">{workout.name}</p>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="bg-gray-50 dark:bg-dark-700 rounded-2xl p-4">
                    <p className="text-3xl font-bold text-gray-900 dark:text-white">
                        {workout.exercises.length}
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Exercises</p>
                </div>
                <div className="bg-gray-50 dark:bg-dark-700 rounded-2xl p-4">
                    <p className="text-3xl font-bold text-gray-900 dark:text-white">{totalSets}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Sets</p>
                </div>
                <div className="bg-gray-50 dark:bg-dark-700 rounded-2xl p-4">
                    <p className="text-3xl font-bold text-gray-900 dark:text-white">{totalReps}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Reps</p>
                </div>
                <div className="bg-gray-50 dark:bg-dark-700 rounded-2xl p-4">
                    <p className="text-3xl font-bold text-primary-500">{formatVolume(totalVolume)}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Volume</p>
                </div>
            </div>

            {duration > 0 && (
                <div className="bg-gradient-to-r from-primary-500/10 to-accent-500/10 rounded-2xl p-4 mb-8">
                    <p className="text-sm text-gray-500 dark:text-gray-400">Duration</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                        {formatDuration(duration)}
                    </p>
                </div>
            )}

            {/* Average RPE */}
            {workout.averageRpe && (
                <div className="mb-8">
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">Average RPE</p>
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-yellow-100 dark:bg-yellow-900/30">
                        <span className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">
                            {workout.averageRpe.toFixed(1)}
                        </span>
                    </div>
                </div>
            )}

            {/* Actions */}
            <div className="flex gap-4">
                <Button variant="outline" onClick={onViewDetails} fullWidth>
                    View Details
                </Button>
                <Button onClick={onClose} fullWidth>
                    Done
                </Button>
            </div>
        </div>
    );
}

function calculateDuration(start: string, end: string): number {
    const [startH, startM] = start.split(':').map(Number);
    const [endH, endM] = end.split(':').map(Number);
    return (endH * 60 + endM) - (startH * 60 + startM);
}

export default WorkoutComplete;
