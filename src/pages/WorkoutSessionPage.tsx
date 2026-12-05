import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Play, Pause, RotateCcw, CheckCircle2, ArrowRight, ArrowLeft, 
  Dumbbell, Timer, AlertCircle, Flame, Star, Trophy, X 
} from 'lucide-react';
import { workoutService } from '../services/workoutService';

interface WorkoutSessionPageProps {
  darkMode: boolean;
}

export const WorkoutSessionPage: React.FC<WorkoutSessionPageProps> = ({ darkMode }) => {
  const navigate = useNavigate();
  const workouts = workoutService.getWorkouts();
  const currentWorkout = workouts[0]; // Active workout

  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentSet, setCurrentSet] = useState(1);
  const [isResting, setIsResting] = useState(false);
  const [restTimeLeft, setRestTimeLeft] = useState(45);
  const [timerRunning, setTimerRunning] = useState(false);
  const [workoutCompleted, setWorkoutCompleted] = useState(false);

  const exercises = currentWorkout?.exercises || [];
  const exercise = exercises[currentIndex];

  // Rest Timer countdown
  useEffect(() => {
    let interval: any = null;
    if (isResting && timerRunning && restTimeLeft > 0) {
      interval = setInterval(() => {
        setRestTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (restTimeLeft === 0 && isResting) {
      setIsResting(false);
      setTimerRunning(false);
      if (currentSet < (exercise?.sets || 3)) {
        setCurrentSet(currentSet + 1);
      } else if (currentIndex < exercises.length - 1) {
        setCurrentIndex(currentIndex + 1);
        setCurrentSet(1);
      } else {
        setWorkoutCompleted(true);
      }
    }
    return () => clearInterval(interval);
  }, [isResting, timerRunning, restTimeLeft, currentSet, currentIndex, exercise, exercises.length]);

  const handleFinishSet = () => {
    if (currentSet < (exercise?.sets || 3)) {
      setIsResting(true);
      setRestTimeLeft(exercise?.restSeconds || 45);
      setTimerRunning(true);
    } else if (currentIndex < exercises.length - 1) {
      setIsResting(true);
      setRestTimeLeft(exercise?.restSeconds || 60);
      setTimerRunning(true);
    } else {
      // Save completion history
      workoutService.addHistoryItem({
        id: `wh-${Date.now()}`,
        userId: 'usr-demo-1',
        workoutPlanId: currentWorkout?.id || 'wp-1',
        workoutTitle: currentWorkout?.title || 'Home Workout Session',
        completedAt: new Date().toISOString(),
        durationCompletedMins: currentWorkout?.durationMins || 30,
        caloriesBurned: 310,
        rating: 5
      });
      setWorkoutCompleted(true);
    }
  };

  const skipRest = () => {
    setIsResting(false);
    setTimerRunning(false);
    if (currentSet < (exercise?.sets || 3)) {
      setCurrentSet(currentSet + 1);
    } else if (currentIndex < exercises.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setCurrentSet(1);
    } else {
      setWorkoutCompleted(true);
    }
  };

  if (workoutCompleted) {
    return (
      <div className="max-w-2xl mx-auto py-12 px-4">
        <div className={`p-8 sm:p-12 rounded-3xl border ${darkMode ? 'bg-[#191919] border-[#282828]' : 'bg-white border-slate-200'} text-center space-y-8 shadow-2xl`}>
          <div className="w-20 h-20 rounded-3xl bg-[#C5F36A]/20 text-[#C5F36A] flex items-center justify-center mx-auto shadow-lg shadow-[#C5F36A]/20">
            <Trophy className="w-10 h-10" />
          </div>

          <div className="space-y-3">
            <span className="text-xs font-bold text-[#C5F36A] uppercase tracking-wider">Workout Completed!</span>
            <h1 className="text-3xl font-extrabold tracking-tight">Fantastic Effort, Athlete!</h1>
            <p className="text-sm text-[#A1A1A1]">You successfully completed <span className="text-white font-semibold">{currentWorkout?.title}</span>.</p>
          </div>

          <div className="grid grid-cols-2 gap-4 py-4">
            <div className="p-4 rounded-2xl bg-[#222] border border-[#333]">
              <span className="text-xs text-[#A1A1A1]">Duration Completed</span>
              <h3 className="text-2xl font-black mt-1 text-[#C5F36A]">{currentWorkout?.durationMins || 30} mins</h3>
            </div>
            <div className="p-4 rounded-2xl bg-[#222] border border-[#333]">
              <span className="text-xs text-[#A1A1A1]">Calories Burned</span>
              <h3 className="text-2xl font-black mt-1 text-amber-400">310 kcal</h3>
            </div>
          </div>

          <button 
            onClick={() => navigate('/dashboard')}
            className="w-full py-4 rounded-2xl bg-[#C5F36A] text-black font-bold text-base hover:bg-[#b5e35a] shadow-xl shadow-[#C5F36A]/20 transition"
          >
            Return to Dashboard
          </button>
        </div>
      </div>
    );
  }

  if (!exercise) {
    return (
      <div className="text-center py-20 space-y-4">
        <p className="text-[#A1A1A1]">No active exercises found.</p>
        <button onClick={() => navigate('/dashboard')} className="px-6 py-3 rounded-xl bg-[#C5F36A] text-black font-bold text-sm">
          Return to Dashboard
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Top Bar */}
      <div className="flex items-center justify-between pb-4 border-b border-current/10">
        <div className="space-y-1">
          <span className="text-xs font-semibold text-[#C5F36A] uppercase">
            Exercise {currentIndex + 1} of {exercises.length}
          </span>
          <h2 className="text-xl font-bold">{currentWorkout?.title}</h2>
        </div>

        <button 
          onClick={() => navigate('/dashboard')} 
          className="p-2 rounded-xl border border-current/20 hover:bg-[#222]"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Rest Timer Overlay State */}
      {isResting ? (
        <div className={`p-12 rounded-3xl border ${darkMode ? 'bg-[#191919] border-[#282828]' : 'bg-white border-slate-200'} text-center space-y-8 shadow-2xl`}>
          <div className="space-y-2">
            <span className="text-xs font-bold text-[#C5F36A] uppercase tracking-widest">Rest Period</span>
            <h3 className="text-6xl font-black tracking-tight text-[#C5F36A]">{restTimeLeft}s</h3>
            <p className="text-xs text-[#A1A1A1]">Catch your breath. Next set is starting soon.</p>
          </div>

          <div className="flex items-center justify-center space-x-4">
            <button 
              onClick={() => setTimerRunning(!timerRunning)}
              className="px-6 py-3 rounded-xl bg-[#222] border border-[#333] font-semibold text-sm flex items-center space-x-2"
            >
              {timerRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              <span>{timerRunning ? 'Pause' : 'Resume'}</span>
            </button>
            <button 
              onClick={skipRest}
              className="px-8 py-3 rounded-xl bg-[#C5F36A] text-black font-bold text-sm hover:bg-[#b5e35a]"
            >
              Skip Rest
            </button>
          </div>
        </div>
      ) : (
        /* Active Exercise View */
        <div className={`p-8 sm:p-12 rounded-3xl border ${darkMode ? 'bg-[#191919] border-[#282828]' : 'bg-white border-slate-200'} space-y-8 shadow-2xl`}>
          <div className="flex items-center justify-between">
            <span className="px-4 py-1.5 rounded-full bg-[#222] border border-[#333] text-xs font-semibold text-[#C5F36A]">
              Set {currentSet} of {exercise.sets}
            </span>
            <span className="text-xs text-[#A1A1A1]">Target: {exercise.targetMuscles.join(', ')}</span>
          </div>

          <div className="space-y-3">
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">{exercise.name}</h1>
            <p className="text-base text-[#A1A1A1] leading-relaxed">{exercise.description}</p>
          </div>

          {/* Reps Counter Banner */}
          <div className="p-8 rounded-2xl bg-[#222] border border-[#333] text-center space-y-2">
            <span className="text-xs text-[#A1A1A1] uppercase font-semibold">Target Repetitions / Duration</span>
            <div className="text-4xl font-black text-[#C5F36A]">{exercise.reps}</div>
          </div>

          {/* Tips */}
          <div className="space-y-2">
            <h4 className="text-xs font-semibold text-[#A1A1A1] uppercase tracking-wider">Form Guidance & Safety</h4>
            <ul className="space-y-2 text-xs text-[#A1A1A1]">
              {exercise.tips.map((tip, i) => (
                <li key={i} className="flex items-center space-x-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#C5F36A]" />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-4 border-t border-current/10 flex items-center justify-between">
            <div className="flex items-center space-x-2 text-xs text-rose-400">
              <AlertCircle className="w-4 h-4" />
              <span>Stop immediately if you experience sharp pain.</span>
            </div>

            <button 
              onClick={handleFinishSet}
              className="px-8 py-4 rounded-2xl bg-[#C5F36A] text-black font-bold text-sm hover:bg-[#b5e35a] shadow-lg shadow-[#C5F36A]/20 transition flex items-center space-x-2"
            >
              <span>{currentSet < exercise.sets ? 'Complete Set & Rest' : currentIndex < exercises.length - 1 ? 'Next Exercise' : 'Finish Workout'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
