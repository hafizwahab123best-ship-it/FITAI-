export type UserGoal = 'lose weight' | 'build muscle' | 'stay fit';

export interface AdminSettings {
  stripeSecretKey: string;
  stripePublishableKey: string;
  bankAccountName: string;
  bankAccountNumber: string;
  bankName: string;
  paypalEmail: string;
}

export interface UserProfile {
  email: string;
  role: 'admin' | 'user';
  name: string;
  age: number;
  weight: number;
  height: number;
  goal: UserGoal;
  subscriptionPlan: 'Free' | 'Pro' | 'Premium' | 'Unlimited';
  aiCredits: number;
  lastCreditReset: number;
  streak: number;
  weeklyGoalCompletion: number; // 0 to 1
  ownerPhotoUrl?: string; // stored for owner
  adminSettings?: AdminSettings;
}

export interface Exercise {
  id: string;
  name: string;
  muscleGroup: string;
  sets: number;
  reps: number;
  restTime: string;
  lottieUrl: string;
  instructions: string[];
}

export interface WorkoutDay {
  id: string;
  day: string;
  title: string;
  exercises: Exercise[];
  isRestDay: boolean;
}

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
  imageUrl?: string;
}
