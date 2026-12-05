import React, { useState } from 'react';
import { User, Check, Sparkles } from 'lucide-react';
import { authService } from '../services/authService';
import { DEFAULT_EQUIPMENT_LIST } from '../data/mockData';
import { FitnessGoal, FitnessLevel } from '../types';

interface ProfilePageProps {
  darkMode: boolean;
}

export const ProfilePage: React.FC<ProfilePageProps> = ({ darkMode }) => {
  const currentUser = authService.getCurrentUser();

  const [fullName, setFullName] = useState(currentUser?.fullName || '');
  const [email, setEmail] = useState(currentUser?.email || '');
  const [age, setAge] = useState(currentUser?.age || 28);
  const [fitnessGoal, setFitnessGoal] = useState<FitnessGoal>(currentUser?.fitnessGoal || 'Muscle Building');
  const [fitnessLevel, setFitnessLevel] = useState<FitnessLevel>(currentUser?.fitnessLevel || 'Intermediate');
  const [availableEquipment, setAvailableEquipment] = useState<string[]>(
    currentUser?.availableEquipment || ['Dumbbells', 'Yoga Mat', 'Open Floor Space']
  );
  const [successMsg, setSuccessMsg] = useState('');

  const toggleEquipment = (item: string) => {
    if (availableEquipment.includes(item)) {
      setAvailableEquipment(availableEquipment.filter(e => e !== item));
    } else {
      setAvailableEquipment([...availableEquipment, item]);
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    authService.updateProfile({
      fullName,
      email,
      age,
      fitnessGoal,
      fitnessLevel,
      availableEquipment
    });
    setSuccessMsg('Profile preferences updated successfully!');
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-3xl font-extrabold tracking-tight">Profile & Preferences</h1>
        <p className="text-sm text-[#A1A1A1]">Manage your personal details, fitness goals, and available equipment.</p>
      </div>

      {successMsg && (
        <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs">
          {successMsg}
        </div>
      )}

      <form onSubmit={handleSave} className={`p-8 rounded-3xl border ${darkMode ? 'bg-[#191919] border-[#282828]' : 'bg-white border-slate-200'} space-y-8 shadow-xl`}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-xs font-semibold text-[#A1A1A1] uppercase">Full Name</label>
            <input 
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className={`w-full px-4 py-3.5 rounded-xl border ${darkMode ? 'bg-[#222] border-[#333] text-white' : 'bg-slate-50 border-slate-300'} text-sm focus:border-[#C5F36A] outline-none`}
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-semibold text-[#A1A1A1] uppercase">Email Address</label>
            <input 
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={`w-full px-4 py-3.5 rounded-xl border ${darkMode ? 'bg-[#222] border-[#333] text-white' : 'bg-slate-50 border-slate-300'} text-sm focus:border-[#C5F36A] outline-none`}
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-semibold text-[#A1A1A1] uppercase">Age</label>
            <input 
              type="number"
              value={age}
              onChange={(e) => setAge(Number(e.target.value))}
              className={`w-full px-4 py-3.5 rounded-xl border ${darkMode ? 'bg-[#222] border-[#333] text-white' : 'bg-slate-50 border-slate-300'} text-sm focus:border-[#C5F36A] outline-none`}
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-semibold text-[#A1A1A1] uppercase">Primary Fitness Goal</label>
            <select 
              value={fitnessGoal}
              onChange={(e) => setFitnessGoal(e.target.value as FitnessGoal)}
              className={`w-full px-4 py-3.5 rounded-xl border ${darkMode ? 'bg-[#222] border-[#333] text-white' : 'bg-slate-50 border-slate-300'} text-sm focus:border-[#C5F36A] outline-none`}
            >
              <option value="Muscle Building">Muscle Building</option>
              <option value="Fat Loss">Fat Loss</option>
              <option value="Strength">Strength</option>
              <option value="General Fitness">General Fitness</option>
              <option value="Flexibility">Flexibility</option>
              <option value="Endurance">Endurance</option>
            </select>
          </div>
        </div>

        {/* Equipment Selection */}
        <div className="space-y-4 pt-4 border-t border-current/10">
          <label className="text-xs font-semibold text-[#A1A1A1] uppercase tracking-wider">Available Equipment</label>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {DEFAULT_EQUIPMENT_LIST.map((item) => {
              const selected = availableEquipment.includes(item);
              return (
                <div 
                  key={item}
                  onClick={() => toggleEquipment(item)}
                  className={`p-4 rounded-2xl border cursor-pointer transition flex items-center justify-between ${
                    selected ? 'border-[#C5F36A] bg-[#C5F36A]/10 text-white' : darkMode ? 'border-[#333] bg-[#222]' : 'border-slate-200 bg-slate-50'
                  }`}
                >
                  <span className="text-xs font-medium">{item}</span>
                  <div className={`w-5 h-5 rounded-md border flex items-center justify-center ${selected ? 'bg-[#C5F36A] border-[#C5F36A] text-black' : 'border-[#555]'}`}>
                    {selected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <button 
          type="submit"
          className="px-8 py-4 rounded-2xl bg-[#C5F36A] text-black font-bold text-sm hover:bg-[#b5e35a] shadow-lg shadow-[#C5F36A]/20 transition"
        >
          Save Changes
        </button>
      </form>
    </div>
  );
};
