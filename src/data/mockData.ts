import { UserProfile, RoomScanResult, WorkoutPlan, WorkoutHistoryItem } from '../types';

export const DEFAULT_EQUIPMENT_LIST = [
  'Dumbbells',
  'Yoga Mat',
  'Resistance Bands',
  'Chair / Bench',
  'Table / Desk',
  'Open Floor Space',
  'Wall Space',
  'Water Bottles (Light Weights)',
  'Pull-up Bar',
  'Kettlebell'
];

export const INITIAL_USER: UserProfile = {
  id: 'usr-demo-1',
  fullName: 'Alex Morgan',
  email: 'alex.morgan@spacefit.ai',
  age: 28,
  fitnessLevel: 'Intermediate',
  fitnessGoal: 'Muscle Building',
  experienceYears: 2,
  preferredDuration: 30,
  weeklyFrequency: 4,
  availableEquipment: ['Dumbbells', 'Yoga Mat', 'Resistance Bands', 'Chair / Bench', 'Open Floor Space'],
  createdAt: new Date().toISOString()
};

export const INITIAL_ROOM_SCAN: RoomScanResult = {
  id: 'scan-demo-1',
  userId: 'usr-demo-1',
  videoFileName: 'living_room_scan_30s.mp4',
  detectedEquipment: ['Dumbbells', 'Yoga Mat', 'Resistance Bands', 'Chair / Bench', 'Open Floor Space'],
  estimatedSpaceSqFt: 145,
  roomType: 'Living Room / Home Studio',
  scanStatus: 'completed',
  createdAt: new Date().toISOString()
};

export const INITIAL_WORKOUT_PLANS: WorkoutPlan[] = [
  {
    id: 'wp-1',
    userId: 'usr-demo-1',
    title: 'Living Room Full-Body Hypertrophy',
    description: 'Designed specifically for your 145 sq ft living room layout using dumbbells, bands, and bodyweight.',
    fitnessGoal: 'Muscle Building',
    durationMins: 30,
    difficulty: 'Intermediate',
    equipmentUsed: ['Dumbbells', 'Resistance Bands', 'Yoga Mat', 'Open Floor Space'],
    createdAt: new Date().toISOString(),
    exercises: [
      {
        id: 'ex-1',
        name: 'Dumbbell Goblet Squats',
        description: 'Hold one dumbbell vertically against your chest. Keep your core braced and descend into a deep squat.',
        sets: 4,
        reps: '12 reps',
        restSeconds: 60,
        targetMuscles: ['Quads', 'Glutes', 'Core'],
        equipmentNeeded: 'Dumbbells',
        difficulty: 'Intermediate',
        tips: ['Keep your chest upright', 'Push knees outward over toes', 'Breathe in on the way down']
      },
      {
        id: 'ex-2',
        name: 'Band-Resisted Push-Ups',
        description: 'Wrap resistance band across upper back and hold ends in hands. Perform standard push-ups against band tension.',
        sets: 3,
        reps: '15 reps',
        restSeconds: 45,
        targetMuscles: ['Chest', 'Triceps', 'Shoulders'],
        equipmentNeeded: 'Resistance Bands',
        difficulty: 'Intermediate',
        tips: ['Maintain a straight plank line', 'Lower chest to 2 inches off floor', 'Explode upwards']
      },
      {
        id: 'ex-3',
        name: 'Single-Arm Dumbbell Rows',
        description: 'Place one knee and hand on chair. Pull dumbbell up towards your hip keeping elbow tucked.',
        sets: 3,
        reps: '12 reps each arm',
        restSeconds: 45,
        targetMuscles: ['Lats', 'Rhomboids', 'Biceps'],
        equipmentNeeded: 'Dumbbells, Chair / Bench',
        difficulty: 'Intermediate',
        tips: ['Do not rotate torso', 'Squeeze shoulder blade at the top', 'Control the descent']
      },
      {
        id: 'ex-4',
        name: 'Dumbbell Overhead Press',
        description: 'Stand tall with dumbbells at shoulder height. Press overhead until arms are fully extended.',
        sets: 3,
        reps: '10 reps',
        restSeconds: 60,
        targetMuscles: ['Shoulders', 'Triceps', 'Core'],
        equipmentNeeded: 'Dumbbells',
        difficulty: 'Intermediate',
        tips: ['Engage glutes to prevent arching back', 'Press straight up', 'Keep core tight']
      },
      {
        id: 'ex-5',
        name: 'Floor Plank with Shoulder Taps',
        description: 'Hold high plank position on yoga mat. Alternately tap opposite shoulder while minimizing hip sway.',
        sets: 3,
        reps: '40 seconds',
        restSeconds: 30,
        targetMuscles: ['Core', 'Transverse Abdominis', 'Shoulders'],
        equipmentNeeded: 'Yoga Mat',
        difficulty: 'Beginner',
        tips: ['Keep hips level with floor', 'Move slowly and deliberately', 'Breathe steadily']
      }
    ]
  },
  {
    id: 'wp-2',
    userId: 'usr-demo-1',
    title: 'Fat Burn & Core Blast Express',
    description: 'High-intensity interval flow utilizing open floor space and resistance bands for maximum calorie burn.',
    fitnessGoal: 'Fat Loss',
    durationMins: 25,
    difficulty: 'Intermediate',
    equipmentUsed: ['Resistance Bands', 'Yoga Mat', 'Open Floor Space'],
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    exercises: [
      {
        id: 'ex-201',
        name: 'Resistance Band Jumping Jacks',
        description: 'Place mini band around thighs just above knees. Perform jumping jacks maintaining outward tension.',
        sets: 3,
        reps: '45 seconds',
        restSeconds: 30,
        targetMuscles: ['Glutes', 'Cardio', 'Shoulders'],
        equipmentNeeded: 'Resistance Bands',
        difficulty: 'Intermediate',
        tips: ['Land softly on balls of feet', 'Keep knees tracking outward']
      },
      {
        id: 'ex-202',
        name: 'Bodyweight Mountain Climbers',
        description: 'In high plank on yoga mat, rapidly drive alternate knees toward your chest.',
        sets: 3,
        reps: '50 reps',
        restSeconds: 30,
        targetMuscles: ['Core', 'Hip Flexors', 'Cardio'],
        equipmentNeeded: 'Yoga Mat',
        difficulty: 'Intermediate',
        tips: ['Keep shoulders directly over wrists', 'Maintain steady hip height']
      },
      {
        id: 'ex-203',
        name: 'Band Pull-Aparts',
        description: 'Hold resistance band with arms straight out in front. Pull band apart horizontally across chest.',
        sets: 3,
        reps: '15 reps',
        restSeconds: 30,
        targetMuscles: ['Rear Delts', 'Upper Back'],
        equipmentNeeded: 'Resistance Bands',
        difficulty: 'Beginner',
        tips: ['Squeeze shoulder blades together', 'Keep arms straight']
      }
    ]
  }
];

export const INITIAL_WORKOUT_HISTORY: WorkoutHistoryItem[] = [
  {
    id: 'wh-1',
    userId: 'usr-demo-1',
    workoutPlanId: 'wp-1',
    workoutTitle: 'Living Room Full-Body Hypertrophy',
    completedAt: new Date(Date.now() - 86400000).toISOString(),
    durationCompletedMins: 32,
    caloriesBurned: 310,
    rating: 5
  },
  {
    id: 'wh-2',
    userId: 'usr-demo-1',
    workoutPlanId: 'wp-2',
    workoutTitle: 'Fat Burn & Core Blast Express',
    completedAt: new Date(Date.now() - 86400000 * 3).toISOString(),
    durationCompletedMins: 26,
    caloriesBurned: 275,
    rating: 4
  }
];

export const WEEKLY_ACTIVITY_DATA = [
  { day: 'Mon', workouts: 1, duration: 30, calories: 310 },
  { day: 'Tue', workouts: 0, duration: 0, calories: 0 },
  { day: 'Wed', workouts: 1, duration: 25, calories: 275 },
  { day: 'Thu', workouts: 0, duration: 0, calories: 0 },
  { day: 'Fri', workouts: 1, duration: 35, calories: 340 },
  { day: 'Sat', workouts: 0, duration: 0, calories: 0 },
  { day: 'Sun', workouts: 0, duration: 0, calories: 0 },
];
