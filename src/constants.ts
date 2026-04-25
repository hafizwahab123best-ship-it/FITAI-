import { UserGoal, WorkoutDay } from './types';

export const INITIAL_USER: any = {
  name: 'John Doe',
  age: 28,
  weight: 80,
  height: 180,
  goal: 'build muscle',
  subscriptionPlan: 'Free',
  aiCredits: 5,
  streak: 5,
  weeklyGoalCompletion: 0.65,
};

export const WEEKLY_PLAN: WorkoutDay[] = [
  {
    id: 'mon',
    day: 'Monday',
    title: 'Chest & Triceps',
    isRestDay: false,
    exercises: [
      {
        id: 'bench-press',
        name: 'Bench Press',
        muscleGroup: 'Chest',
        sets: 4,
        reps: 10,
        restTime: '90s',
        lottieUrl: 'https://assets5.lottiefiles.com/packages/lf20_at6p7e.json',
        instructions: [
          'Lie on your back on a flat bench.',
          'Grip the barbell with hands slightly wider than shoulder-width.',
          'Lower the bar to your chest.',
          'Push the bar back up to the starting position.'
        ]
      },
      {
        id: 'tricep-pushdown',
        name: 'Tricep Pushdown',
        muscleGroup: 'Triceps',
        sets: 3,
        reps: 12,
        restTime: '60s',
        lottieUrl: 'https://assets5.lottiefiles.com/packages/lf20_at6p7e.json',
        instructions: [
          'Attach a straight or angled bar to a high pulley.',
          'Grip the bar with overhand grip.',
          'Keep elbows close to your body.',
          'Push the bar down until arms are fully extended.'
        ]
      }
    ]
  },
  {
    id: 'tue',
    day: 'Tuesday',
    title: 'Back & Biceps',
    isRestDay: false,
    exercises: [
      {
        id: 'deadlift',
        name: 'Deadlift',
        muscleGroup: 'Back',
        sets: 4,
        reps: 8,
        restTime: '120s',
        lottieUrl: 'https://assets5.lottiefiles.com/packages/lf20_at6p7e.json',
        instructions: [
          'Stand with feet hip-width apart.',
          'Bend at hips and knees, grip the barbell.',
          'Keep back straight and lift the bar by extending hips and knees.',
          'Lower the bar back to the floor.'
        ]
      }
    ]
  },
  { id: 'wed', day: 'Wednesday', title: 'Rest Day', isRestDay: true, exercises: [] },
  { id: 'thu', day: 'Thursday', title: 'Leg Day', isRestDay: false, exercises: [] },
  { id: 'fri', day: 'Friday', title: 'Shoulders', isRestDay: false, exercises: [] },
  { id: 'sat', day: 'Saturday', title: 'Cardio', isRestDay: false, exercises: [] },
  { id: 'sun', day: 'Sunday', title: 'Rest Day', isRestDay: true, exercises: [] },
];
