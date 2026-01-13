import React, { useState } from 'react';
import { Workout, Exercise, SetRecord } from '../../types';
import { SetCard } from './SetCard';
import { RPESelector } from './RPESelector';
import { Button } from '../Common/Button';
import { MUSCLE_GROUPS, EQUIPMENT_TYPES } from '../../utils/constants';

interface WorkoutLoggerProps {
    workout?: Workout;
    onSaveWorkout?: (workout: Workout) => void;
    onCompleteWorkout?: (workout: Workout) => void;
}

export function WorkoutLogger({ workout, onSaveWorkout, onCompleteWorkout }: WorkoutLoggerProps) {
    const [currentWorkout, setCurrentWorkout] = useState<Workout>(workout || {
        name: 'New Workout',
        date: new Date().toISOString().split('T')[0],
        completed: false,
        exercises: [],
    });
    const [newExerciseName, setNewExerciseName] = useState('');
    const [newExerciseMuscle, setNewExerciseMuscle] = useState('Chest');
    const [showAddExercise, setShowAddExercise] = useState(false);

    const handleAddExercise = () => {
        if (!newExerciseName.trim()) return;

        const newExercise: Exercise = {
            id: Date.now(),
            name: newExerciseName,
            muscleGroup: newExerciseMuscle,
            orderIndex: currentWorkout.exercises.length + 1,
            sets: [],
        };

        setCurrentWorkout(prev => ({
            ...prev,
            exercises: [...prev.exercises, newExercise],
        }));
        setNewExerciseName('');
        setShowAddExercise(false);
    };

    const handleAddSet = (exerciseId: number, set: Omit<SetRecord, 'id' | 'setNumber'>) => {
        setCurrentWorkout(prev => ({
            ...prev,
            exercises: prev.exercises.map(ex => {
                if (ex.id === exerciseId) {
                    return {
                        ...ex,
                        sets: [...ex.sets, { ...set, id: Date.now(), setNumber: ex.sets.length + 1 }],
                    };
                }
                return ex;
            }),
        }));
    };

    const handleRemoveExercise = (exerciseId: number) => {
        setCurrentWorkout(prev => ({
            ...prev,
            exercises: prev.exercises.filter(ex => ex.id !== exerciseId),
        }));
    };

    const handleComplete = () => {
        const completed = { ...currentWorkout, completed: true, endTime: new Date().toTimeString().slice(0, 5) };
        onCompleteWorkout?.(completed);
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="bg-white dark:bg-dark-800 rounded-2xl p-6 shadow-lg">
                <div className="flex items-center justify-between mb-4">
                    <input
                        type="text"
                        value={currentWorkout.name}
                        onChange={(e) => setCurrentWorkout(prev => ({ ...prev, name: e.target.value }))}
                        className="text-2xl font-bold bg-transparent border-0 text-gray-900 dark:text-white focus:outline-none focus:ring-0 w-full"
                        placeholder="Workout Name"
                    />
                </div>
                <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
                    <span>{currentWorkout.exercises.length} exercises</span>
                    <span>•</span>
                    <span>{currentWorkout.exercises.reduce((sum, ex) => sum + ex.sets.length, 0)} sets</span>
                </div>
            </div>

            {/* Exercises */}
            <div className="space-y-4">
                {currentWorkout.exercises.map((exercise) => (
                    <div key={exercise.id} className="bg-white dark:bg-dark-800 rounded-2xl p-6 shadow-lg">
                        <div className="flex items-center justify-between mb-4">
                            <div>
                                <h3 className="text-lg font-bold text-gray-900 dark:text-white">{exercise.name}</h3>
                                <p className="text-sm text-gray-500 dark:text-gray-400">{exercise.muscleGroup}</p>
                            </div>
                            <button
                                onClick={() => handleRemoveExercise(exercise.id!)}
                                className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                </svg>
                            </button>
                        </div>

                        {/* Sets */}
                        <div className="space-y-3 mb-4">
                            {exercise.sets.map((set, index) => (
                                <SetCard key={set.id} set={set} index={index} />
                            ))}
                        </div>

                        {/* Add Set */}
                        <AddSetForm exerciseId={exercise.id!} onAddSet={handleAddSet} />
                    </div>
                ))}
            </div>

            {/* Add Exercise */}
            {showAddExercise ? (
                <div className="bg-white dark:bg-dark-800 rounded-2xl p-6 shadow-lg">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Add Exercise</h3>
                    <div className="space-y-4">
                        <input
                            type="text"
                            value={newExerciseName}
                            onChange={(e) => setNewExerciseName(e.target.value)}
                            placeholder="Exercise name"
                            className="w-full px-4 py-3 rounded-xl bg-gray-100 dark:bg-dark-700 border-0 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500"
                        />
                        <select
                            value={newExerciseMuscle}
                            onChange={(e) => setNewExerciseMuscle(e.target.value)}
                            className="w-full px-4 py-3 rounded-xl bg-gray-100 dark:bg-dark-700 border-0 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500"
                        >
                            {MUSCLE_GROUPS.map(mg => (
                                <option key={mg} value={mg}>{mg}</option>
                            ))}
                        </select>
                        <div className="flex gap-3">
                            <Button onClick={handleAddExercise} fullWidth>Add Exercise</Button>
                            <Button variant="ghost" onClick={() => setShowAddExercise(false)}>Cancel</Button>
                        </div>
                    </div>
                </div>
            ) : (
                <button
                    onClick={() => setShowAddExercise(true)}
                    className="w-full p-4 rounded-2xl border-2 border-dashed border-gray-300 dark:border-dark-600 text-gray-500 dark:text-gray-400 hover:border-primary-500 hover:text-primary-500 transition-colors flex items-center justify-center gap-2"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    Add Exercise
                </button>
            )}

            {/* Actions */}
            {currentWorkout.exercises.length > 0 && (
                <div className="flex gap-4">
                    <Button variant="outline" onClick={() => onSaveWorkout?.(currentWorkout)} fullWidth>
                        Save Workout
                    </Button>
                    <Button onClick={handleComplete} fullWidth>
                        Complete Workout
                    </Button>
                </div>
            )}
        </div>
    );
}

interface AddSetFormProps {
    exerciseId: number;
    onAddSet: (exerciseId: number, set: Omit<SetRecord, 'id' | 'setNumber'>) => void;
}

function AddSetForm({ exerciseId, onAddSet }: AddSetFormProps) {
    const [weight, setWeight] = useState('');
    const [reps, setReps] = useState('');
    const [rpe, setRpe] = useState<number | undefined>();

    const handleSubmit = () => {
        if (!weight || !reps) return;
        onAddSet(exerciseId, {
            weight: parseFloat(weight),
            reps: parseInt(reps),
            rpe,
        });
        setWeight('');
        setReps('');
        setRpe(undefined);
    };

    return (
        <div className="flex items-center gap-3">
            <input
                type="number"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                placeholder="lbs"
                className="w-20 px-3 py-2 rounded-lg bg-gray-100 dark:bg-dark-700 border-0 text-gray-900 dark:text-white text-center focus:ring-2 focus:ring-primary-500"
            />
            <span className="text-gray-400">×</span>
            <input
                type="number"
                value={reps}
                onChange={(e) => setReps(e.target.value)}
                placeholder="reps"
                className="w-20 px-3 py-2 rounded-lg bg-gray-100 dark:bg-dark-700 border-0 text-gray-900 dark:text-white text-center focus:ring-2 focus:ring-primary-500"
            />
            <RPESelector value={rpe} onChange={setRpe} compact />
            <Button size="sm" onClick={handleSubmit}>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
            </Button>
        </div>
    );
}

export default WorkoutLogger;
