import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Dumbbell, ArrowRight, ArrowLeft, Check, Sparkles } from 'lucide-react';
import { authService } from '../services/authService';
import { FitnessGoal, FitnessLevel } from '../types';
import { DEFAULT_EQUIPMENT_LIST } from '../data/mockData';

interface OnboardingPageProps {
  darkMode: boolean;
}

export const OnboardingPage: React.FC<OnboardingPageProps> = ({ darkMode }) => {
  const navigate = useNavigate();
  const currentUser = authService.getCurrentUser();

  const [step, setStep] = useState(1);
  const totalSteps = 4;

  const [age, setAge] = useState<number>(currentUser?.age || 26);
  const [fitnessLevel, setFitnessLevel] = useState<FitnessLevel>(currentUser?.fitnessLevel || 'Intermediate');
  const [fitnessGoal, setFitnessGoal] = useState<FitnessGoal>(currentUser?.fitnessGoal || 'Muscle Building');
  const [experienceYears, setExperienceYears] = useState<number>(currentUser?.experienceYears || 2);
  const [preferredDuration, setPreferredDuration] = useState<number>(currentUser?.preferredDuration || 30);
  const [weeklyFrequency, setWeeklyFrequency] = useState<number>(currentUser?.weeklyFrequency || 4);
  const [availableEquipment, setAvailableEquipment] = useState<string[]>(
    currentUser?.availableEquipment || ['Dumbbells', 'Yoga Mat', 'Open Floor Space']
  );

  const toggleEquipment = (item: string) => {
    if (availableEquipment.includes(item)) {
      setAvailableEquipment(availableEquipment.filter(e => e !== item));
    } else {
      setAvailableEquipment([...availableEquipment, item]);
    }
  };

  const handleFinish = () => {
    authService.updateProfile({
      age,
      fitnessLevel,
      fitnessGoal,
      experienceYears,
      preferredDuration,
      weeklyFrequency,
      availableEquipment
    });
    navigate('/scanner'); // Next logical step in user journey!
  };

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-[#111111] text-[#F5F5F0]' : 'bg-slate-50 text-slate-900'} flex items-center justify-center p-4 py-12`}>
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#C5F36A]/10 blur-[140px] rounded-full pointer-events-none" />

      <div className={`w-full max-w-2xl p-8 sm:p-12 rounded-3xl border ${darkMode ? 'bg-[#191919] border-[#282828]' : 'bg-white border-slate-200'} shadow-2xl relative z-10 space-y-8`}>
        {/* Progress Bar */}
        <div className="space-y-3">
          <div className="flex items-center justify-between text-xs font-semibold text-[#A1A1A1]">
            <span>Step {step} of {totalSteps}</span>
            <span>{Math.round((step / totalSteps) * 100)}% Complete</span>
          </div>
          <div className="w-full h-2 rounded-full bg-[#2a2a2a] overflow-hidden">
            <div 
              className="h-full bg-[#C5F36A] transition-all duration-500"
              style={{ width: `${(step / totalSteps) * 100}%` }}
            />
          </div>
        </div>

        {/* Step 1: Goals & Experience */}
        {step === 1 && (
          <div className="space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-bold text-[#C5F36A] uppercase tracking-wider">Fitness Profile</span>
              <h2 className="text-2xl font-extrabold tracking-tight">What is your primary fitness goal?</h2>
              <p className="text-sm text-[#A1A1A1]">We'll calibrate your AI workout generator based on your objectives.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { goal: 'Muscle Building', desc: 'Build size, mass & hypertrophy' },
                { goal: 'Fat Loss', desc: 'Metabolic conditioning & definition' },
                { goal: 'Strength', desc: 'Raw power and compound strength' },
                { goal: 'General Fitness', desc: 'Overall vitality & well-being' },
                { goal: 'Flexibility', desc: 'Mobility, stretch & recovery' },
                { goal: 'Endurance', desc: 'Stamina and cardiovascular health' }
              ].map((item) => (
                <div 
                  key={item.goal}
                  onClick={() => setFitnessGoal(item.goal as FitnessGoal)}
                  className={`p-5 rounded-2xl border cursor-pointer transition ${
                    fitnessGoal === item.goal 
                      ? 'border-[#C5F36A] bg-[#C5F36A]/10 text-white' 
                      : darkMode ? 'border-[#333] bg-[#222] hover:border-[#555]' : 'border-slate-200 bg-slate-50 hover:border-slate-300'
                  }`}
                >
                  <h4 className="font-bold text-sm mb-1">{item.goal}</h4>
                  <p className="text-xs text-[#A1A1A1]">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Step 2: Experience & Level */}
        {step === 2 && (
          <div className="space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-bold text-[#C5F36A] uppercase tracking-wider">Fitness Background</span>
              <h2 className="text-2xl font-extrabold tracking-tight">What is your current fitness level?</h2>
              <p className="text-sm text-[#A1A1A1]">Ensures exercises match your capability and joint safety.</p>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  { level: 'Beginner', desc: 'New to working out or returning after a long break' },
                  { level: 'Intermediate', desc: 'Consistent training for 6+ months with good form' },
                  { level: 'Advanced', desc: 'Experienced athlete looking for high intensity' }
                ].map((item) => (
                  <div 
                    key={item.level}
                    onClick={() => setFitnessLevel(item.level as FitnessLevel)}
                    className={`p-6 rounded-2xl border cursor-pointer transition ${
                      fitnessLevel === item.level 
                        ? 'border-[#C5F36A] bg-[#C5F36A]/10 text-white' 
                        : darkMode ? 'border-[#333] bg-[#222] hover:border-[#555]' : 'border-slate-200 bg-slate-50 hover:border-slate-300'
                    }`}
                  >
                    <h4 className="font-bold text-base mb-2">{item.level}</h4>
                    <p className="text-xs text-[#A1A1A1] leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-4 pt-4">
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-[#A1A1A1] uppercase">Your Age</label>
                  <input 
                    type="number"
                    value={age}
                    onChange={(e) => setAge(Number(e.target.value))}
                    className={`w-full px-4 py-3 rounded-xl border ${darkMode ? 'bg-[#222] border-[#333] text-white' : 'bg-slate-50 border-slate-300'} text-sm focus:border-[#C5F36A] outline-none`}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-[#A1A1A1] uppercase">Years Experience</label>
                  <input 
                    type="number"
                    value={experienceYears}
                    onChange={(e) => setExperienceYears(Number(e.target.value))}
                    className={`w-full px-4 py-3 rounded-xl border ${darkMode ? 'bg-[#222] border-[#333] text-white' : 'bg-slate-50 border-slate-300'} text-sm focus:border-[#C5F36A] outline-none`}
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Schedule & Duration */}
        {step === 3 && (
          <div className="space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-bold text-[#C5F36A] uppercase tracking-wider">Schedule & Routine</span>
              <h2 className="text-2xl font-extrabold tracking-tight">How much time can you commit?</h2>
              <p className="text-sm text-[#A1A1A1]">Set your preferred workout duration and weekly training frequency.</p>
            </div>

            <div className="space-y-6">
              <div className="space-y-3">
                <label className="text-xs font-semibold text-[#A1A1A1] uppercase">Preferred Workout Duration</label>
                <div className="grid grid-cols-3 gap-4">
                  {[20, 30, 45, 60].map((mins) => (
                    <div 
                      key={mins}
                      onClick={() => setPreferredDuration(mins)}
                      className={`p-4 rounded-2xl border text-center cursor-pointer transition ${
                        preferredDuration === mins 
                          ? 'border-[#C5F36A] bg-[#C5F36A]/10 font-bold text-white' 
                          : darkMode ? 'border-[#333] bg-[#222]' : 'border-slate-200 bg-slate-50'
                      }`}
                    >
                      <span className="text-xl">{mins}</span>
                      <span className="block text-xs text-[#A1A1A1]">minutes</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-xs font-semibold text-[#A1A1A1] uppercase">Weekly Training Frequency ({weeklyFrequency} days / week)</label>
                <input 
                  type="range"
                  min="2"
                  max="6"
                  value={weeklyFrequency}
                  onChange={(e) => setWeeklyFrequency(Number(e.target.value))}
                  className="w-full accent-[#C5F36A] cursor-pointer"
                />
                <div className="flex justify-between text-xs text-[#A1A1A1]">
                  <span>2 Days</span>
                  <span>4 Days</span>
                  <span>6 Days</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step 4: Available Equipment */}
        {step === 4 && (
          <div className="space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-bold text-[#C5F36A] uppercase tracking-wider">Environment Setup</span>
              <h2 className="text-2xl font-extrabold tracking-tight">What equipment do you have available?</h2>
              <p className="text-sm text-[#A1A1A1]">Select all items you currently have in your room. (Our AI room scanner will verify this next!)</p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {DEFAULT_EQUIPMENT_LIST.map((item) => {
                const selected = availableEquipment.includes(item);
                return (
                  <div 
                    key={item}
                    onClick={() => toggleEquipment(item)}
                    className={`p-4 rounded-2xl border cursor-pointer transition flex items-center justify-between ${
                      selected 
                        ? 'border-[#C5F36A] bg-[#C5F36A]/10 text-white' 
                        : darkMode ? 'border-[#333] bg-[#222]' : 'border-slate-200 bg-slate-50'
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
        )}

        {/* Buttons */}
        <div className="flex items-center justify-between pt-6 border-t border-[#2a2a2a]">
          {step > 1 ? (
            <button 
              onClick={() => setStep(step - 1)}
              className="px-6 py-3 rounded-xl border border-[#333] text-sm font-semibold flex items-center space-x-2 hover:bg-[#222] transition"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>
          ) : <div />}

          {step < totalSteps ? (
            <button 
              onClick={() => setStep(step + 1)}
              className="px-8 py-3.5 rounded-xl bg-[#C5F36A] text-black font-bold text-sm hover:bg-[#b5e35a] shadow-lg shadow-[#C5F36A]/20 transition flex items-center space-x-2"
            >
              <span>Next Step</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button 
              onClick={handleFinish}
              className="px-8 py-3.5 rounded-xl bg-[#C5F36A] text-black font-bold text-sm hover:bg-[#b5e35a] shadow-lg shadow-[#C5F36A]/20 transition flex items-center space-x-2"
            >
              <span>Complete & Scan Room</span>
              <Sparkles className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
