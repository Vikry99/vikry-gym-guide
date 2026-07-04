export type WorkoutId = 'A' | 'B' | 'C' | 'BOXING' | 'REHAB' | 'REST';

export type Exercise = {
  id: string;
  name: string;
  equipment: string;
  target: string;
  sets: number;
  reps: string;
  tempo: string;
  rest: string;
  intensity: string;
  category: 'lower' | 'upper' | 'core' | 'rehab' | 'cardio' | 'mobility';
  priority?: 'main' | 'support' | 'rehab' | 'optional';
  kneeNote?: string;
  instructions: string[];
  cues: string[];
  alternatives?: string[];
};

export type WorkoutExercise = {
  exerciseId: string;
  note?: string;
  sets?: number;
  reps?: string;
};

export type Workout = {
  id: WorkoutId;
  title: string;
  subtitle: string;
  goal: string;
  duration: string;
  vibe: string;
  color: string;
  exercises: WorkoutExercise[];
};

export type ScheduleDay = {
  day: number;
  label: string;
  workoutId: WorkoutId;
  description: string;
};

export type SetLog = {
  weight: string;
  reps: string;
  rpe: string;
  pain: string;
  done: boolean;
};

export type ExerciseLog = {
  exerciseId: string;
  sets: SetLog[];
};

export type SessionLog = {
  id: string;
  date: string;
  workoutId: WorkoutId;
  notes: string;
  energy: string;
  kneePainBefore: string;
  kneePainAfter: string;
  items: ExerciseLog[];
};

export type UserSettings = {
  startDate: string;
  bodyWeightKg: string;
  gymStartHour: string;
  treadmillDefault: string;
};
