import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Dumbbell, Sparkles, Clock, Flame, ArrowRight, Play, CheckCircle2, Sliders } from 'lucide-react';
import { workoutService } from '../services/workoutService';
import { roomAnalysisService } from '../services/roomAnalysisService';
import { authService } from '../services/authService';
import { FitnessGoal, FitnessLevel, WorkoutPlan } from '../types';

interface WorkoutGeneratorPageProps {
  darkMode: boolean;
}

export const WorkoutGeneratorPage: React.FC<WorkoutGeneratorPageProps> = ({ darkMode }) => {
  const navigate = useNavigate();
  const currentUser = authService.getCurrentUser();
  const lastScan = roomAnalysisService.getLastScan();

  const [goal, setGoal] = useState<FitnessGoal>(currentUser?.fitnessGoal || 'Muscle Building');
  const [level, setLevel] = useState<FitnessLevel>(currentUser?.fitnessLevel || 'Intermediate');
  const [duration, setDuration] = useState<number>(currentUser?.preferredDuration || 30);
  const [equipment, setEquipment] = useState<string[]>(
    lastScan?.detectedEquipment || currentUser?.availableEquipment || ['Dumbbells', 'Yoga Mat', 'Open Floor Space']
  );

  const [generating, setGenerating] = useState(false);
  const [latestPlan, setLatestPlan] = useState<WorkoutPlan | null>(null);

  const handleGenerate = () => {
    setGenerating(true);
    setTimeout(() => {
      const plan = workoutService.generateWorkout(goal, level, equipment, duration);
      setLatestPlan(plan);
      setGenerating(false);
    }, 1200);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* Header */}
      <div className="space-y-2">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#C5F36A]/20 text-[#C5F36A] text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5" />
          <span>AI Exercise Synthesis Engine</span>
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight">Generate Personalized Workout</h1>
        <p className="text-sm text-[#A1A1A1]">
          Configure your preferences below or let our AI engine synthesize a workout matched to your scanned room and equipment.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Controls Column */}
        <div className={`lg:col-span-5 p-6 sm:p-8 rounded-3xl border ${darkMode ? 'bg-[#191919] border-[#282828]' : 'bg-white border-slate-200'} space-y-6 shadow-xl`}>
          <div className="flex items-center space-x-2 pb-4 border-b border-current/10">
            <Sliders className="w-5 h-5 text-[#C5F36A]" />
            <h3 className="font-bold text-lg">Workout Parameters</h3>
          </div>

          <div className="space-y-5">
            {/* Fitness Goal */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-[#A1A1A1] uppercase tracking-wider">Fitness Goal</label>
              <select 
                value={goal}
                onChange={(e) => setGoal(e.target.value as FitnessGoal)}
                className={`w-full px-4 py-3.5 rounded-xl border ${darkMode ? 'bg-[#222] border-[#333] text-white' : 'bg-slate-50 border-slate-300 text-slate-900'} text-sm focus:border-[#C5F36A] outline-none`}
              >
                <option value="Muscle Building">Muscle Building & Hypertrophy</option>
                <option value="Fat Loss">Fat Loss & Metabolic Burn</option>
                <option value="Strength">Raw Power & Strength</option>
                <option value="General Fitness">General Fitness & Health</option>
                <option value="Flexibility">Flexibility & Mobility</option>
                <option value="Endurance">Stamina & Cardio Endurance</option>
              </select>
            </div>

            {/* Fitness Level */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-[#A1A1A1] uppercase tracking-wider">Fitness Level</label>
              <select 
                value={level}
                onChange={(e) => setLevel(e.target.value as FitnessLevel)}
                className={`w-full px-4 py-3.5 rounded-xl border ${darkMode ? 'bg-[#222] border-[#333] text-white' : 'bg-slate-50 border-slate-300 text-slate-900'} text-sm focus:border-[#C5F36A] outline-none`}
              >
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
            </div>

            {/* Duration */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-[#A1A1A1] uppercase tracking-wider">Workout Duration</label>
              <div className="grid grid-cols-4 gap-2">
                {[20, 30, 45, 60].map((m) => (
                  <button
                    key={m}
                    onClick={() => setDuration(m)}
                    className={`py-3 rounded-xl border text-xs font-bold transition ${
                      duration === m 
                        ? 'bg-[#C5F36A] border-[#C5F36A] text-black' 
                        : darkMode ? 'border-[#333] bg-[#222] text-[#A1A1A1]' : 'border-slate-300 bg-slate-50 text-slate-700'
                    }`}
                  >
                    {m}m
                  </button>
                ))}
              </div>
            </div>

            {/* Equipment Summary */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-[#A1A1A1] uppercase tracking-wider">Active Equipment Constraints</label>
              <div className="p-4 rounded-2xl bg-[#222] border border-[#333] flex flex-wrap gap-1.5">
                {equipment.map((eq, i) => (
                  <span key={i} className="px-2.5 py-1 rounded-lg bg-[#333] text-[11px] text-[#C5F36A] font-medium">
                    {eq}
                  </span>
                ))}
              </div>
            </div>

            <button 
              onClick={handleGenerate}
              disabled={generating}
              className="w-full py-4 rounded-2xl bg-[#C5F36A] text-black font-bold text-sm hover:bg-[#b5e35a] shadow-lg shadow-[#C5F36A]/20 transition flex items-center justify-center space-x-2 mt-4"
            >
              <Sparkles className="w-4 h-4" />
              <span>{generating ? 'Synthesizing Workout...' : 'Generate New Routine'}</span>
            </button>
          </div>
        </div>

        {/* Generated Preview Column */}
        <div className="lg:col-span-7 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold">Generated Workout Preview</h3>
            {latestPlan && <span className="text-xs text-emerald-400 font-semibold flex items-center space-x-1"><CheckCircle2 className="w-3.5 h-3.5" /><span>Ready</span></span>}
          </div>

          {latestPlan ? (
            <div className={`p-6 sm:p-8 rounded-3xl border ${darkMode ? 'bg-[#191919] border-[#282828]' : 'bg-white border-slate-200'} space-y-6 shadow-xl`}>
              <div className="space-y-2 pb-6 border-b border-current/10">
                <div className="flex items-center space-x-2 text-xs text-[#C5F36A] font-semibold">
                  <span>{latestPlan.fitnessGoal}</span>
                  <span>•</span>
                  <span>{latestPlan.durationMins} mins</span>
                  <span>•</span>
                  <span>{latestPlan.difficulty}</span>
                </div>
                <h2 className="text-2xl font-bold">{latestPlan.title}</h2>
                <p className="text-sm text-[#A1A1A1]">{latestPlan.description}</p>
              </div>

              {/* Exercises List */}
              <div className="space-y-3">
                <h4 className="text-xs font-semibold text-[#A1A1A1] uppercase tracking-wider">Exercise Breakdown</h4>
                <div className="space-y-3 max-h-[400px] overflow-y-auto pr-1">
                  {latestPlan.exercises.map((ex, i) => (
                    <div key={i} className={`p-4 rounded-2xl border ${darkMode ? 'bg-[#222] border-[#323232]' : 'bg-slate-50 border-slate-200'} space-y-2`}>
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-sm">{i + 1}. {ex.name}</span>
                        <span className="text-xs text-[#C5F36A] font-semibold">{ex.sets} sets × {ex.reps}</span>
                      </div>
                      <p className="text-xs text-[#A1A1A1]">{ex.description}</p>
                      <div className="flex items-center justify-between text-[11px] text-[#A1A1A1] pt-1">
                        <span>Rest: {ex.restSeconds}s</span>
                        <span>Target: {ex.targetMuscles.join(', ')}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <button 
                onClick={() => navigate('/workout-session')}
                className="w-full py-4 rounded-2xl bg-[#C5F36A] text-black font-bold text-sm hover:bg-[#b5e35a] shadow-xl shadow-[#C5F36A]/20 transition flex items-center justify-center space-x-2"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>Start Interactive Workout Mode</span>
              </button>
            </div>
          ) : (
            <div className={`p-16 rounded-3xl border ${darkMode ? 'bg-[#191919] border-[#282828]' : 'bg-white border-slate-200'} text-center space-y-4 shadow-xl flex flex-col items-center justify-center`}>
              <div className="w-16 h-16 rounded-2xl bg-[#C5F36A]/10 text-[#C5F36A] flex items-center justify-center">
                <Dumbbell className="w-8 h-8" />
              </div>
              <h4 className="text-lg font-bold">No Workout Generated Yet</h4>
              <p className="text-xs text-[#A1A1A1] max-w-sm">
                Click "Generate New Routine" on the left to synthesize your custom home workout plan instantly.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
