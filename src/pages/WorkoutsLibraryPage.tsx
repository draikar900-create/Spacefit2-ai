import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Dumbbell, Play, Sparkles, Clock, CheckCircle2 } from 'lucide-react';
import { workoutService } from '../services/workoutService';

interface WorkoutsLibraryPageProps {
  darkMode: boolean;
}

export const WorkoutsLibraryPage: React.FC<WorkoutsLibraryPageProps> = ({ darkMode }) => {
  const navigate = useNavigate();
  const workouts = workoutService.getWorkouts();

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="space-y-2">
          <h1 className="text-3xl font-extrabold tracking-tight">My Workout Library</h1>
          <p className="text-sm text-[#A1A1A1]">Browse all generated spatial workout routines tailored to your room.</p>
        </div>
        <button 
          onClick={() => navigate('/generator')}
          className="px-6 py-3.5 rounded-2xl bg-[#C5F36A] text-black font-bold text-sm hover:bg-[#b5e35a] shadow-lg shadow-[#C5F36A]/20 transition flex items-center space-x-2"
        >
          <Sparkles className="w-4 h-4" />
          <span>Generate New Workout</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {workouts.map((plan) => (
          <div key={plan.id} className={`p-6 sm:p-8 rounded-3xl border ${darkMode ? 'bg-[#191919] border-[#282828]' : 'bg-white border-slate-200'} space-y-6 shadow-xl flex flex-col justify-between`}>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <span className="px-3 py-1 rounded-full bg-[#222] text-[#C5F36A] text-xs font-semibold border border-[#333]">
                  {plan.fitnessGoal}
                </span>
                <span className="text-xs text-[#A1A1A1]">• {plan.durationMins} mins • {plan.difficulty}</span>
              </div>
              <h3 className="text-xl font-bold">{plan.title}</h3>
              <p className="text-xs text-[#A1A1A1] leading-relaxed">{plan.description}</p>
            </div>

            <div className="space-y-4 pt-4 border-t border-current/10">
              <div className="flex items-center justify-between text-xs text-[#A1A1A1]">
                <span>{plan.exercises.length} Exercises</span>
                <span>Equipment: {plan.equipmentUsed.slice(0, 2).join(', ')}</span>
              </div>

              <button 
                onClick={() => navigate('/workout-session')}
                className="w-full py-3.5 rounded-xl bg-[#C5F36A] text-black font-bold text-xs hover:bg-[#b5e35a] transition flex items-center justify-center space-x-2"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Start Session</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
