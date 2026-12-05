import React from 'react';
import { TrendingUp, Award, Flame, Calendar, CheckCircle2, Dumbbell } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { workoutService } from '../services/workoutService';
import { WEEKLY_ACTIVITY_DATA } from '../data/mockData';

interface ProgressPageProps {
  darkMode: boolean;
}

export const ProgressPage: React.FC<ProgressPageProps> = ({ darkMode }) => {
  const history = workoutService.getHistory();

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-3xl font-extrabold tracking-tight">Progress & Analytics</h1>
        <p className="text-sm text-[#A1A1A1]">Track your consistency, active training time, and calorie milestones.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {[
          { label: 'Total Workouts', value: history.length + 12, icon: Dumbbell, color: 'text-emerald-400' },
          { label: 'Current Streak', value: '4 Days', icon: Flame, color: 'text-amber-400' },
          { label: 'Total Calories Burned', value: '3,850 kcal', icon: Award, color: 'text-[#C5F36A]' }
        ].map((s, idx) => (
          <div key={idx} className={`p-6 rounded-3xl border ${darkMode ? 'bg-[#191919] border-[#282828]' : 'bg-white border-slate-200'} space-y-3`}>
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#A1A1A1] uppercase">{s.label}</span>
              <s.icon className={`w-5 h-5 ${s.color}`} />
            </div>
            <h3 className="text-3xl font-black">{s.value}</h3>
          </div>
        ))}
      </div>

      {/* Chart */}
      <div className={`p-8 rounded-3xl border ${darkMode ? 'bg-[#191919] border-[#282828]' : 'bg-white border-slate-200'} space-y-6 shadow-xl`}>
        <h3 className="text-lg font-bold">Calorie Burn Progression</h3>
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={WEEKLY_ACTIVITY_DATA}>
              <defs>
                <linearGradient id="colorProgress" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#C5F36A" stopOpacity={0.4}/>
                  <stop offset="95%" stopColor="#C5F36A" stopOpacity={0.0}/>
                </linearGradient>
              </defs>
              <XAxis dataKey="day" stroke="#777" tick={{ fontSize: 12 }} />
              <YAxis stroke="#777" tick={{ fontSize: 12 }} />
              <Tooltip contentStyle={{ backgroundColor: '#1a1a1a', borderColor: '#333', borderRadius: '12px', color: '#fff' }} />
              <Area type="monotone" dataKey="calories" stroke="#C5F36A" strokeWidth={3} fillOpacity={1} fill="url(#colorProgress)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* History Log */}
      <div className={`p-8 rounded-3xl border ${darkMode ? 'bg-[#191919] border-[#282828]' : 'bg-white border-slate-200'} space-y-6 shadow-xl`}>
        <h3 className="text-lg font-bold">Complete Workout History</h3>
        <div className="space-y-3">
          {history.map((item: any, idx: number) => (
            <div key={idx} className={`p-4 rounded-2xl border ${darkMode ? 'bg-[#222] border-[#323232]' : 'bg-slate-50 border-slate-200'} flex items-center justify-between`}>
              <div className="space-y-1">
                <h4 className="text-sm font-semibold">{item.workoutTitle}</h4>
                <p className="text-xs text-[#A1A1A1]">{new Date(item.completedAt).toLocaleDateString()} • {item.durationCompletedMins} mins • {item.caloriesBurned} kcal</p>
              </div>
              <div className="w-8 h-8 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
                <CheckCircle2 className="w-4 h-4" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
