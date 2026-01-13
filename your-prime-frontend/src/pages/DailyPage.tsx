import React, { useState } from 'react';
import { WorkoutLogger } from '../components/Workout/WorkoutLogger';
import { WorkoutComplete } from '../components/Workout/WorkoutComplete';
import { DailyView } from '../components/Dashboard/DailyView';
import { Modal } from '../components/Common/Modal';
import { Button } from '../components/Common/Button';
import { useWorkouts } from '../hooks/useWorkouts';
import { Workout } from '../types';
import { formatDate } from '../utils/dateHelpers';

export function DailyPage() {
    const { workouts, getTodayWorkouts, completeWorkout, loading } = useWorkouts();
    const [showLogger, setShowLogger] = useState(false);
    const [completedWorkout, setCompletedWorkout] = useState<Workout | null>(null);

    const todayWorkouts = getTodayWorkouts();

    const handleCompleteWorkout = async (workout: Workout) => {
        if (workout.id) {
            await completeWorkout(workout.id);
        }
        setCompletedWorkout(workout);
        setShowLogger(false);
    };

    return (
        <div className="space-y-6 animate-fade-in">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                        Today's Training
                    </h1>
                    <p className="text-gray-500 dark:text-gray-400 mt-1">
                        {formatDate(new Date())}
                    </p>
                </div>
                <Button onClick={() => setShowLogger(true)}>
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    New Workout
                </Button>
            </div>

            {/* Today's Schedule */}
            <DailyView
                schedule={todayWorkouts.map(w => ({
                    id: w.id!,
                    type: 'workout' as const,
                    name: w.name,
                    startTime: w.startTime,
                    completed: w.completed,
                    description: w.description,
                }))}
            />

            {/* Recent Activity */}
            <div className="bg-white dark:bg-dark-800 rounded-2xl p-6 shadow-lg">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Recent Workouts</h2>
                <div className="space-y-3">
                    {workouts.slice(0, 5).map((workout) => (
                        <div
                            key={workout.id}
                            className="flex items-center justify-between p-4 rounded-xl bg-gray-50 dark:bg-dark-700 hover:bg-gray-100 dark:hover:bg-dark-600 transition-colors cursor-pointer"
                        >
                            <div className="flex items-center gap-4">
                                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${workout.completed
                                        ? 'bg-green-100 dark:bg-green-900/30'
                                        : 'bg-primary-100 dark:bg-primary-900/30'
                                    }`}>
                                    {workout.completed ? (
                                        <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                        </svg>
                                    ) : (
                                        <svg className="w-5 h-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                    )}
                                </div>
                                <div>
                                    <h3 className="font-semibold text-gray-900 dark:text-white">{workout.name}</h3>
                                    <p className="text-sm text-gray-500 dark:text-gray-400">{formatDate(workout.date)}</p>
                                </div>
                            </div>
                            <div className="text-right">
                                <p className="font-medium text-gray-900 dark:text-white">
                                    {workout.exercises.length} exercises
                                </p>
                                {workout.totalVolume && (
                                    <p className="text-sm text-gray-500 dark:text-gray-400">
                                        {workout.totalVolume.toLocaleString()} vol
                                    </p>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Workout Logger Modal */}
            <Modal isOpen={showLogger} onClose={() => setShowLogger(false)} title="Log Workout" size="lg">
                <WorkoutLogger onCompleteWorkout={handleCompleteWorkout} />
            </Modal>

            {/* Workout Complete Modal */}
            <Modal isOpen={!!completedWorkout} onClose={() => setCompletedWorkout(null)} size="md">
                {completedWorkout && (
                    <WorkoutComplete
                        workout={completedWorkout}
                        onClose={() => setCompletedWorkout(null)}
                    />
                )}
            </Modal>
        </div>
    );
}

export default DailyPage;
