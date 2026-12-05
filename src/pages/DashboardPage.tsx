import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Dumbbell, Camera, Sparkles, TrendingUp, Flame, Clock, Calendar, 
  ArrowRight, Play, CheckCircle2, Award, Zap, Box 
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { authService } from '../services/authService';
import { workoutService } from '../services/workoutService';
import { roomAnalysisService } from '../services/roomAnalysisService';
import { WEEKLY_ACTIVITY_DATA } from '../data/mockData';

interface DashboardPageProps {
  darkMode: boolean;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({ darkMode }) => {
  const navigate = useNavigate();
  const currentUser = authService.getCurrentUser();
  const workouts = workoutService.getWorkouts();
  const history = workoutService.getHistory();
  const lastScan = roomAnalysisService.getLastScan();

  const todayWorkout = workouts[0];

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Welcome Banner */}
      <div className={`p-8 rounded-3xl border ${darkMode ? 'bg-gradient-to-r from-[#1c1c1c] via-[#161616] to-[#121212] border-[#2c2c2c]' : 'bg-slate-900 text-white border-slate-800'} relative overflow-hidden shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6`}>
        <div className="absolute -right-10 -bottom-10 w-72 h-72 bg-[#C5F36A]/10 blur-[100px] rounded-full pointer-events-none" />
        
        <div className="space-y-3 relative z-10">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#C5F36A]/20 text-[#C5F36A] text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Goal: {currentUser?.fitnessGoal || 'Muscle Building'}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Welcome Back, {currentUser?.fullName?.split(' ')[0] || 'Athlete'}!
          </h1>
          <p className="text-sm text-[#A1A1A1] max-w-xl">
            Your home space is calibrated and optimized. Ready to make the most of your room today?
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 relative z-10">
          <button 
            onClick={() => navigate('/scanner')}
            className="px-6 py-3.5 rounded-2xl bg-[#222] border border-[#333] hover:border-[#555] text-white font-semibold text-sm transition flex items-center space-x-2"
          >
            <Camera className="w-4 h-4 text-[#C5F36A]" />
            <span>Scan New Space</span>
          </button>
          <button 
            onClick={() => navigate('/generator')}
            className="px-6 py-3.5 rounded-2xl bg-[#C5F36A] text-black font-bold text-sm hover:bg-[#b5e35a] shadow-lg shadow-[#C5F36A]/20 transition flex items-center space-x-2"
          >
            <Zap className="w-4 h-4 fill-current" />
            <span>Generate Workout</span>
          </button>
        </div>
      </div>

      {/* Stats Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          {
            label: 'Total Workouts',
            value: history.length + 12,
            change: '+3 this week',
            icon: Dumbbell,
            color: 'text-emerald-400',
            bg: 'bg-emerald-500/10'
          },
          {
            label: 'Workout Streak',
            value: '4 Days',
            change: 'Personal Best!',
            icon: Flame,
            color: 'text-amber-400',
            bg: 'bg-amber-500/10'
          },
          {
            label: 'Total Active Time',
            value: '345 mins',
            change: '+45m vs last week',
            icon: Clock,
            color: 'text-[#C5F36A]',
            bg: 'bg-[#C5F36A]/10'
          },
          {
            label: 'Usable Room Space',
            value: `${lastScan.estimatedSpaceSqFt || 145} sq ft`,
            change: lastScan.roomType,
            icon: Box,
            color: 'text-blue-400',
            bg: 'bg-blue-500/10'
          }
        ].map((stat, idx) => (
          <div key={idx} className={`p-6 rounded-3xl border ${darkMode ? 'bg-[#191919] border-[#282828]' : 'bg-white border-slate-200'} space-y-4 shadow-sm`}>
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#A1A1A1] uppercase tracking-wider">{stat.label}</span>
              <div className={`w-10 h-10 rounded-2xl ${stat.bg} ${stat.color} flex items-center justify-center`}>
                <stat.icon className="w-5 h-5" />
              </div>
            </div>
            <div>
              <h3 className="text-3xl font-black tracking-tight">{stat.value}</h3>
              <p className="text-xs text-[#A1A1A1] mt-1">{stat.change}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Main Grid: Today's Workout + Weekly Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Today's Recommended Workout */}
        <div className="lg:col-span-6 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold">Today's Recommended Workout</h3>
            <span className="text-xs font-semibold text-[#C5F36A]">AI Optimized</span>
          </div>

          {todayWorkout ? (
            <div className={`p-6 sm:p-8 rounded-3xl border ${darkMode ? 'bg-[#191919] border-[#282828]' : 'bg-white border-slate-200'} space-y-6 shadow-md relative overflow-hidden group`}>
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#C5F36A]/5 rounded-bl-full pointer-events-none" />

              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <span className="px-3 py-1 rounded-full bg-[#222] text-[#C5F36A] text-xs font-semibold border border-[#333]">
                    {todayWorkout.fitnessGoal}
                  </span>
                  <span className="text-xs text-[#A1A1A1]">• {todayWorkout.durationMins} mins • {todayWorkout.difficulty}</span>
                </div>
                <h4 className="text-2xl font-bold">{todayWorkout.title}</h4>
                <p className="text-sm text-[#A1A1A1]">{todayWorkout.description}</p>
              </div>

              {/* Exercise Count & Equipment Tags */}
              <div className="space-y-3 pt-2">
                <div className="flex items-center justify-between text-xs text-[#A1A1A1] font-semibold uppercase">
                  <span>Included Exercises ({todayWorkout.exercises.length})</span>
                  <span>Equipment: {todayWorkout.equipmentUsed.slice(0, 2).join(', ')}</span>
                </div>
                <div className="space-y-2">
                  {todayWorkout.exercises.slice(0, 3).map((ex, i) => (
                    <div key={i} className={`p-3 rounded-2xl border ${darkMode ? 'bg-[#222] border-[#313131]' : 'bg-slate-50 border-slate-200'} flex items-center justify-between text-sm`}>
                      <span className="font-medium">{ex.name}</span>
                      <span className="text-xs text-[#A1A1A1]">{ex.sets} sets × {ex.reps}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button 
                onClick={() => navigate('/workout-session')}
                className="w-full py-4 rounded-2xl bg-[#C5F36A] text-black font-bold text-sm hover:bg-[#b5e35a] shadow-lg shadow-[#C5F36A]/20 transition flex items-center justify-center space-x-2"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>Start Workout Session</span>
              </button>
            </div>
          ) : (
            <div className={`p-8 rounded-3xl border ${darkMode ? 'bg-[#191919] border-[#282828]' : 'bg-white border-slate-200'} text-center space-y-4`}>
              <p className="text-sm text-[#A1A1A1]">No active workout recommended. Generate one now!</p>
              <button 
                onClick={() => navigate('/generator')}
                className="px-6 py-3 rounded-xl bg-[#C5F36A] text-black font-bold text-sm"
              >
                Generate Workout
              </button>
            </div>
          )}
        </div>

        {/* Weekly Activity Chart */}
        <div className="lg:col-span-6 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold">Weekly Activity & Calories</h3>
            <span className="text-xs text-[#A1A1A1]">Last 7 Days</span>
          </div>

          <div className={`p-6 sm:p-8 rounded-3xl border ${darkMode ? 'bg-[#191919] border-[#282828]' : 'bg-white border-slate-200'} space-y-6 shadow-md`}>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={WEEKLY_ACTIVITY_DATA}>
                  <defs>
                    <linearGradient id="colorCalories" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#C5F36A" stopOpacity={0.4}/>
                      <stop offset="95%" stopColor="#C5F36A" stopOpacity={0.0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="day" stroke="#777" textAnchor="end" tick={{ fontSize: 12 }} />
                  <YAxis stroke="#777" tick={{ fontSize: 12 }} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1a1a1a', borderColor: '#333', borderRadius: '12px', color: '#fff' }}
                  />
                  <Area type="monotone" dataKey="calories" stroke="#C5F36A" strokeWidth={3} fillOpacity={1} fill="url(#colorCalories)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-current/10">
              <div>
                <span className="text-xs text-[#A1A1A1]">Total Weekly Burn</span>
                <h4 className="text-2xl font-black mt-1">1,225 kcal</h4>
              </div>
              <div>
                <span className="text-xs text-[#A1A1A1]">Workouts Completed</span>
                <h4 className="text-2xl font-black mt-1">3 Sessions</h4>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Equipment Summary & Recent Scans */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-4">
        {/* Available Equipment */}
        <div className={`lg:col-span-6 p-6 sm:p-8 rounded-3xl border ${darkMode ? 'bg-[#191919] border-[#282828]' : 'bg-white border-slate-200'} space-y-6`}>
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold">Detected Room Equipment</h3>
            <button onClick={() => navigate('/scanner')} className="text-xs text-[#C5F36A] hover:underline font-semibold">
              Rescan Room
            </button>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {lastScan.detectedEquipment.map((eq, i) => (
              <div key={i} className={`px-4 py-2 rounded-2xl border ${darkMode ? 'bg-[#222] border-[#333] text-white' : 'bg-slate-100 border-slate-200 text-slate-800'} text-xs font-medium flex items-center space-x-2`}>
                <div className="w-2 h-2 rounded-full bg-[#C5F36A]" />
                <span>{eq}</span>
              </div>
            ))}
          </div>

          <div className="p-4 rounded-2xl bg-[#222] border border-[#333] flex items-center justify-between text-xs text-[#A1A1A1]">
            <span>Room Layout: {lastScan.roomType}</span>
            <span className="text-[#C5F36A] font-semibold">{lastScan.estimatedSpaceSqFt} sq ft usable area</span>
          </div>
        </div>

        {/* Recent Workout History */}
        <div className={`lg:col-span-6 p-6 sm:p-8 rounded-3xl border ${darkMode ? 'bg-[#191919] border-[#282828]' : 'bg-white border-slate-200'} space-y-6`}>
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold">Recent Workout History</h3>
            <button onClick={() => navigate('/workouts')} className="text-xs text-[#C5F36A] hover:underline font-semibold">
              View All
            </button>
          </div>

          <div className="space-y-3">
            {history.slice(0, 2).map((item: any, idx: number) => (
              <div key={idx} className={`p-4 rounded-2xl border ${darkMode ? 'bg-[#222] border-[#313131]' : 'bg-slate-50 border-slate-200'} flex items-center justify-between`}>
                <div className="space-y-1">
                  <h4 className="text-sm font-semibold">{item.workoutTitle}</h4>
                  <p className="text-xs text-[#A1A1A1]">{item.durationCompletedMins} mins • {item.caloriesBurned} kcal</p>
                </div>
                <div className="w-8 h-8 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
