import { WorkoutPlan, FitnessGoal, FitnessLevel } from '../types';
import { INITIAL_WORKOUT_PLANS } from '../data/mockData';

const WORKOUTS_KEY = 'spacefit_workouts_v2';
const HISTORY_KEY = 'spacefit_history_v2';

export const workoutService = {
  getWorkouts(): WorkoutPlan[] {
    try {
      const data = localStorage.getItem(WORKOUTS_KEY);
      if (!data) return INITIAL_WORKOUT_PLANS;
      return JSON.parse(data);
    } catch {
      return INITIAL_WORKOUT_PLANS;
    }
  },

  saveWorkouts(plans: WorkoutPlan[]): void {
    localStorage.setItem(WORKOUTS_KEY, JSON.stringify(plans));
  },

  addWorkout(plan: WorkoutPlan): void {
    const list = this.getWorkouts();
    this.saveWorkouts([plan, ...list]);
  },

  getHistory() {
    try {
      const data = localStorage.getItem(HISTORY_KEY);
      if (!data) return [];
      return JSON.parse(data);
    } catch {
      return [];
    }
  },

  saveHistory(history: any[]): void {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
  },

  addHistoryItem(item: any): void {
    const history = this.getHistory();
    this.saveHistory([item, ...history]);
  },

  generateWorkout(
    goal: FitnessGoal,
    level: FitnessLevel,
    equipment: string[],
    durationMins: number
  ): WorkoutPlan {
    const hasDumbbells = equipment.includes('Dumbbells');
    const hasBands = equipment.includes('Resistance Bands');
    const hasChair = equipment.includes('Chair / Bench');
    const hasMat = equipment.includes('Yoga Mat');

    const exercises = [];

    // Exercise 1: Lower body compound
    if (hasDumbbells) {
      exercises.push({
        id: `ex-${Date.now()}-1`,
        name: 'Dumbbell Goblet Squats',
        description: 'Hold dumbbell vertically at chest level. Lower hips back and down while keeping chest proud.',
        sets: level === 'Beginner' ? 3 : 4,
        reps: '10-12 reps',
        restSeconds: 60,
        targetMuscles: ['Quads', 'Glutes', 'Core'],
        equipmentNeeded: 'Dumbbells',
        difficulty: level,
        tips: ['Keep heels flat on floor', 'Brace core throughout movement']
      });
    } else {
      exercises.push({
        id: `ex-${Date.now()}-1`,
        name: 'Bodyweight Air Squats',
        description: 'Shoulder-width stance, descend smoothly into a deep squat, keeping chest upright.',
        sets: 3,
        reps: '15 reps',
        restSeconds: 45,
        targetMuscles: ['Quads', 'Glutes'],
        equipmentNeeded: 'Open Floor Space',
        difficulty: level,
        tips: ['Maintain steady rhythmic breathing', 'Squeeze glutes at top']
      });
    }

    // Exercise 2: Upper body push
    if (hasBands) {
      exercises.push({
        id: `ex-${Date.now()}-2`,
        name: 'Resistance Band Chest Press',
        description: 'Anchor band securely behind back at shoulder blade height. Press handles forward.',
        sets: 3,
        reps: '12-15 reps',
        restSeconds: 45,
        targetMuscles: ['Chest', 'Triceps', 'Shoulders'],
        equipmentNeeded: 'Resistance Bands',
        difficulty: level,
        tips: ['Control return phase', 'Keep elbows slightly tucked']
      });
    } else {
      exercises.push({
        id: `ex-${Date.now()}-2`,
        name: 'Standard Push-Ups',
        description: 'Plank position with hands shoulder-width apart. Lower chest to floor and push up.',
        sets: 3,
        reps: '10-12 reps',
        restSeconds: 45,
        targetMuscles: ['Chest', 'Triceps', 'Core'],
        equipmentNeeded: hasMat ? 'Yoga Mat' : 'Open Floor Space',
        difficulty: level,
        tips: ['Keep glutes engaged', 'Do not let lower back sag']
      });
    }

    // Exercise 3: Upper body pull
    if (hasDumbbells && hasChair) {
      exercises.push({
        id: `ex-${Date.now()}-3`,
        name: 'Single-Arm Dumbbell Row',
        description: 'Support upper body on chair, pull dumbbell towards hip squeezing lat muscle.',
        sets: 3,
        reps: '10 reps each arm',
        restSeconds: 45,
        targetMuscles: ['Lats', 'Upper Back', 'Biceps'],
        equipmentNeeded: 'Dumbbells, Chair / Bench',
        difficulty: level,
        tips: ['Pull with elbow, not hand', 'Keep spine neutral']
      });
    } else if (hasBands) {
      exercises.push({
        id: `ex-${Date.now()}-3`,
        name: 'Seated Band Rows',
        description: 'Sit on floor with legs extended, loop band around feet and pull handles toward ribs.',
        sets: 3,
        reps: '15 reps',
        restSeconds: 45,
        targetMuscles: ['Upper Back', 'Biceps'],
        equipmentNeeded: 'Resistance Bands, Yoga Mat',
        difficulty: level,
        tips: ['Keep chest lifted', 'Squeeze shoulder blades']
      });
    } else {
      exercises.push({
        id: `ex-${Date.now()}-3`,
        name: 'Prone Superman Extensions',
        description: 'Lie face down on mat, simultaneously lift arms, chest, and legs a few inches off floor.',
        sets: 3,
        reps: '12 reps',
        restSeconds: 30,
        targetMuscles: ['Lower Back', 'Glutes'],
        equipmentNeeded: 'Yoga Mat',
        difficulty: level,
        tips: ['Pause 1 second at top', 'Look down at mat to keep neck neutral']
      });
    }

    // Exercise 4: Core / Accessory
    exercises.push({
      id: `ex-${Date.now()}-4`,
      name: goal === 'Fat Loss' ? 'High Plank Mountain Climbers' : 'Forearm Plank Hold',
      description: goal === 'Fat Loss' ? 'Rapidly drive knees to chest in plank position.' : 'Hold rigid forearm plank with braced core.',
      sets: 3,
      reps: goal === 'Fat Loss' ? '45 seconds' : '45 seconds',
      restSeconds: 30,
      targetMuscles: ['Core', 'Transverse Abdominis'],
      equipmentNeeded: hasMat ? 'Yoga Mat' : 'Open Floor Space',
      difficulty: level,
      tips: ['Keep breathing steady', 'Do not elevate hips']
    });

    const titleMap: Record<FitnessGoal, string> = {
      'Muscle Building': 'Hypertrophy & Strength Builder',
      'Fat Loss': 'Metabolic Fat Burn & Tone',
      'Strength': 'Power & Functional Strength',
      'General Fitness': 'Total Body Vitality Routine',
      'Flexibility': 'Mobility & Flow Session',
      'Endurance': 'Cardio & Stamina Circuit'
    };

    const newPlan: WorkoutPlan = {
      id: `wp-${Date.now()}`,
      userId: 'usr-demo-1',
      title: `${titleMap[goal] || 'Custom'} (${durationMins}m)`,
      description: `Tailored for your ${level.toLowerCase()} level focusing on ${goal.toLowerCase()} with ${equipment.slice(0, 3).join(', ')}.`,
      fitnessGoal: goal,
      durationMins,
      difficulty: level,
      equipmentUsed: equipment,
      createdAt: new Date().toISOString(),
      exercises,
      isCustom: true
    };

    this.addWorkout(newPlan);
    return newPlan;
  }
};
