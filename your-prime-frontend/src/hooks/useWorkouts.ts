import { useState, useEffect, useCallback } from 'react';
import { Workout, CreateWorkoutRequest, Exercise, SetRecord } from '../types';
import { workoutService } from '../services/api/workoutService';

export function useWorkouts() {
    const [workouts, setWorkouts] = useState<Workout[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchWorkouts = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await workoutService.getAll();
            setWorkouts(data);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to fetch workouts');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchWorkouts();
    }, [fetchWorkouts]);

    const createWorkout = async (request: CreateWorkoutRequest): Promise<Workout | null> => {
        try {
            const newWorkout = await workoutService.create(request);
            setWorkouts((prev) => [...prev, newWorkout]);
            return newWorkout;
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to create workout');
            return null;
        }
    };

    const updateWorkout = async (id: number, updates: Partial<Workout>): Promise<boolean> => {
        try {
            const updated = await workoutService.update(id, updates);
            setWorkouts((prev) => prev.map((w) => (w.id === id ? updated : w)));
            return true;
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to update workout');
            return false;
        }
    };

    const completeWorkout = async (id: number): Promise<boolean> => {
        try {
            const completed = await workoutService.complete(id);
            setWorkouts((prev) => prev.map((w) => (w.id === id ? completed : w)));
            return true;
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to complete workout');
            return false;
        }
    };

    const deleteWorkout = async (id: number): Promise<boolean> => {
        try {
            await workoutService.delete(id);
            setWorkouts((prev) => prev.filter((w) => w.id !== id));
            return true;
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to delete workout');
            return false;
        }
    };

    const addExercise = async (
        workoutId: number,
        exercise: Omit<Exercise, 'id' | 'sets'>
    ): Promise<Exercise | null> => {
        try {
            const newExercise = await workoutService.addExercise(workoutId, exercise);
            setWorkouts((prev) =>
                prev.map((w) =>
                    w.id === workoutId ? { ...w, exercises: [...w.exercises, newExercise] } : w
                )
            );
            return newExercise;
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to add exercise');
            return null;
        }
    };

    const addSet = async (
        workoutId: number,
        exerciseId: number,
        set: Omit<SetRecord, 'id'>
    ): Promise<SetRecord | null> => {
        try {
            const newSet = await workoutService.addSet(workoutId, exerciseId, set);
            setWorkouts((prev) =>
                prev.map((w) =>
                    w.id === workoutId
                        ? {
                            ...w,
                            exercises: w.exercises.map((e) =>
                                e.id === exerciseId ? { ...e, sets: [...e.sets, newSet] } : e
                            ),
                        }
                        : w
                )
            );
            return newSet;
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to add set');
            return null;
        }
    };

    const getTodayWorkouts = (): Workout[] => {
        const today = new Date().toISOString().split('T')[0];
        return workouts.filter((w) => w.date === today);
    };

    return {
        workouts,
        loading,
        error,
        fetchWorkouts,
        createWorkout,
        updateWorkout,
        completeWorkout,
        deleteWorkout,
        addExercise,
        addSet,
        getTodayWorkouts,
    };
}

export default useWorkouts;
