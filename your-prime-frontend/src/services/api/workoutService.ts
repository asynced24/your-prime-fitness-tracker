import { Workout, CreateWorkoutRequest, Exercise, SetRecord } from '../../types';
import { getToday } from '../../utils/dateHelpers';

// Mock data for immediate UI rendering
const mockWorkouts: Workout[] = [
    {
        id: 1,
        name: 'Push Day',
        description: 'Chest, Shoulders, Triceps',
        date: getToday(),
        startTime: '09:00',
        completed: false,
        totalVolume: 15000,
        averageRpe: 7.5,
        exercises: [
            {
                id: 1,
                name: 'Bench Press',
                muscleGroup: 'Chest',
                category: 'Compound',
                orderIndex: 1,
                sets: [
                    { id: 1, setNumber: 1, weight: 135, reps: 10, rpe: 7 },
                    { id: 2, setNumber: 2, weight: 155, reps: 8, rpe: 7.5 },
                    { id: 3, setNumber: 3, weight: 175, reps: 6, rpe: 8 },
                ],
            },
            {
                id: 2,
                name: 'Overhead Press',
                muscleGroup: 'Shoulders',
                category: 'Compound',
                orderIndex: 2,
                sets: [
                    { id: 4, setNumber: 1, weight: 95, reps: 10, rpe: 7 },
                    { id: 5, setNumber: 2, weight: 105, reps: 8, rpe: 8 },
                    { id: 6, setNumber: 3, weight: 115, reps: 6, rpe: 8.5 },
                ],
            },
        ],
    },
    {
        id: 2,
        name: 'Pull Day',
        description: 'Back and Biceps',
        date: new Date(Date.now() - 86400000).toISOString().split('T')[0],
        startTime: '10:00',
        endTime: '11:15',
        completed: true,
        totalVolume: 18500,
        averageRpe: 7.8,
        exercises: [
            {
                id: 3,
                name: 'Barbell Row',
                muscleGroup: 'Back',
                category: 'Compound',
                orderIndex: 1,
                sets: [
                    { id: 7, setNumber: 1, weight: 135, reps: 10, rpe: 7 },
                    { id: 8, setNumber: 2, weight: 155, reps: 8, rpe: 8 },
                    { id: 9, setNumber: 3, weight: 175, reps: 6, rpe: 8.5 },
                ],
            },
        ],
    },
    {
        id: 3,
        name: 'Leg Day',
        description: 'Quads, Hamstrings, Glutes',
        date: new Date(Date.now() + 86400000).toISOString().split('T')[0],
        completed: false,
        exercises: [],
    },
];

let workoutsData = [...mockWorkouts];

export const workoutService = {
    async getAll(): Promise<Workout[]> {
        await delay(300);
        return workoutsData;
    },

    async getById(id: number): Promise<Workout | undefined> {
        await delay(200);
        return workoutsData.find((w) => w.id === id);
    },

    async getToday(): Promise<Workout[]> {
        await delay(200);
        const today = getToday();
        return workoutsData.filter((w) => w.date === today);
    },

    async create(request: CreateWorkoutRequest): Promise<Workout> {
        await delay(300);
        const newWorkout: Workout = {
            id: workoutsData.length + 1,
            name: request.name,
            description: request.description,
            date: request.date || getToday(),
            completed: false,
            exercises: [],
        };
        workoutsData.push(newWorkout);
        return newWorkout;
    },

    async update(id: number, updates: Partial<Workout>): Promise<Workout> {
        await delay(300);
        const index = workoutsData.findIndex((w) => w.id === id);
        if (index !== -1) {
            workoutsData[index] = { ...workoutsData[index], ...updates };
            return workoutsData[index];
        }
        throw new Error('Workout not found');
    },

    async complete(id: number): Promise<Workout> {
        await delay(300);
        const workout = workoutsData.find((w) => w.id === id);
        if (workout) {
            workout.completed = true;
            workout.endTime = new Date().toTimeString().slice(0, 5);
            return workout;
        }
        throw new Error('Workout not found');
    },

    async delete(id: number): Promise<void> {
        await delay(300);
        workoutsData = workoutsData.filter((w) => w.id !== id);
    },

    async addExercise(workoutId: number, exercise: Omit<Exercise, 'id' | 'sets'>): Promise<Exercise> {
        await delay(200);
        const workout = workoutsData.find((w) => w.id === workoutId);
        if (workout) {
            const newExercise: Exercise = {
                ...exercise,
                id: Date.now(),
                sets: [],
            };
            workout.exercises.push(newExercise);
            return newExercise;
        }
        throw new Error('Workout not found');
    },

    async addSet(workoutId: number, exerciseId: number, set: Omit<SetRecord, 'id'>): Promise<SetRecord> {
        await delay(150);
        const workout = workoutsData.find((w) => w.id === workoutId);
        const exercise = workout?.exercises.find((e) => e.id === exerciseId);
        if (exercise) {
            const newSet: SetRecord = { ...set, id: Date.now() };
            exercise.sets.push(newSet);
            return newSet;
        }
        throw new Error('Exercise not found');
    },
};

function delay(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
}

export default workoutService;
