export type FitnessGoal = 'Muscle Building' | 'Fat Loss' | 'Strength' | 'General Fitness' | 'Flexibility' | 'Endurance';

export type FitnessLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export interface UserProfile {
  id: string;
  fullName: string;
  email: string;
  age: number;
  fitnessLevel: FitnessLevel;
  fitnessGoal: FitnessGoal;
  experienceYears: number;
  preferredDuration: number; // in minutes
  weeklyFrequency: number; // days per week
  availableEquipment: string[];
  createdAt: string;
}

export interface RoomScanResult {
  id: string;
  userId: string;
  videoFileName: string;
  detectedEquipment: string[];
  estimatedSpaceSqFt: number;
  roomType: string;
  scanStatus: 'completed' | 'analyzing' | 'failed';
  createdAt: string;
}

export interface Exercise {
  id: string;
  name: string;
  description: string;
  sets: number;
  reps: string; // e.g. "10-12" or "45 sec"
  restSeconds: number;
  targetMuscles: string[];
  equipmentNeeded: string;
  difficulty: FitnessLevel;
  tips: string[];
  videoDemoUrl?: string;
}

export interface WorkoutPlan {
  id: string;
  userId: string;
  title: string;
  description: string;
  fitnessGoal: FitnessGoal;
  durationMins: number;
  difficulty: FitnessLevel;
  exercises: Exercise[];
  equipmentUsed: string[];
  createdAt: string;
  isCustom?: boolean;
}

export interface WorkoutHistoryItem {
  id: string;
  userId: string;
  workoutPlanId: string;
  workoutTitle: string;
  completedAt: string;
  durationCompletedMins: number;
  caloriesBurned: number;
  rating?: number;
}

export interface UserPreferences {
  availableEquipment: string[];
  weeklyFrequency: number;
  preferredDuration: number;
}
