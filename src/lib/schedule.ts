import { exercises, schedule, workouts } from '../data/program';
import type { Exercise, Workout, WorkoutId } from '../types';

export function getTodaySchedule(date = new Date()) {
  return schedule.find((item) => item.day === date.getDay()) ?? schedule[0];
}

export function getWorkout(id: WorkoutId): Workout | undefined {
  return workouts.find((workout) => workout.id === id);
}

export function getExercise(id: string): Exercise {
  const exercise = exercises.find((item) => item.id === id);
  if (!exercise) throw new Error(`Exercise not found: ${id}`);
  return exercise;
}

export function getWorkoutExercises(workoutId: WorkoutId) {
  const workout = getWorkout(workoutId);
  if (!workout) return [];
  return workout.exercises.map((item) => {
    const exercise = getExercise(item.exerciseId);
    return {
      ...exercise,
      sets: item.sets ?? exercise.sets,
      reps: item.reps ?? exercise.reps,
      workoutNote: item.note
    };
  });
}

export function getNextGymWorkoutLabel() {
  const today = new Date().getDay();
  const upcoming = [...schedule, ...schedule]
    .filter((_, idx) => idx > today)
    .find((item) => item.workoutId === 'A' || item.workoutId === 'B' || item.workoutId === 'C');
  return upcoming ? `${upcoming.label}: ${upcoming.workoutId}` : 'Senin: A';
}
