import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Dumbbell, Mail, Lock, User, Eye, EyeOff, ArrowRight } from 'lucide-react';
import { authService } from '../services/authService';

interface SignupPageProps {
  darkMode: boolean;
}

export const SignupPage: React.FC<SignupPageProps> = ({ darkMode }) => {
  const navigate = useNavigate();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!fullName || !email || !password) {
      setError('Please fill in all required fields.');
      return;
    }
    if (!agreeTerms) {
      setError('You must agree to the Terms and Conditions.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      try {
        authService.signup(fullName, email, password);
        navigate('/onboarding');
      } catch (err: any) {
        setError(err.message || 'Signup failed.');
      } finally {
        setLoading(false);
      }
    }, 800);
  };

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-[#111111] text-[#F5F5F0]' : 'bg-slate-50 text-slate-900'} flex items-center justify-center p-4`}>
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#C5F36A]/10 blur-[120px] rounded-full pointer-events-none" />

      <div className={`w-full max-w-md p-8 sm:p-10 rounded-3xl border ${darkMode ? 'bg-[#191919] border-[#282828]' : 'bg-white border-slate-200'} shadow-2xl relative z-10 space-y-8`}>
        {/* Header */}
        <div className="text-center space-y-3">
          <div 
            onClick={() => navigate('/')} 
            className="w-12 h-12 rounded-2xl bg-[#C5F36A] text-black flex items-center justify-center mx-auto cursor-pointer shadow-lg shadow-[#C5F36A]/20"
          >
            <Dumbbell className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight">Create Your SpaceFit Account</h1>
          <p className="text-sm text-[#A1A1A1]">Start your AI-powered home fitness journey today.</p>
        </div>

        {error && (
          <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs">
            {error}
          </div>
        )}

        <form onSubmit={handleSignup} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-[#A1A1A1] uppercase tracking-wider">Full Name</label>
            <div className="relative">
              <User className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-[#A1A1A1]" />
              <input 
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
                placeholder="Alex Morgan"
                className={`w-full pl-12 pr-4 py-3.5 rounded-xl border ${darkMode ? 'bg-[#222] border-[#333] text-white' : 'bg-slate-50 border-slate-300 text-slate-900'} text-sm focus:outline-none focus:border-[#C5F36A] transition`}
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-[#A1A1A1] uppercase tracking-wider">Email Address</label>
            <div className="relative">
              <Mail className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-[#A1A1A1]" />
              <input 
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="you@domain.com"
                className={`w-full pl-12 pr-4 py-3.5 rounded-xl border ${darkMode ? 'bg-[#222] border-[#333] text-white' : 'bg-slate-50 border-slate-300 text-slate-900'} text-sm focus:outline-none focus:border-[#C5F36A] transition`}
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-[#A1A1A1] uppercase tracking-wider">Password</label>
            <div className="relative">
              <Lock className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-[#A1A1A1]" />
              <input 
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="At least 6 characters"
                className={`w-full pl-12 pr-12 py-3.5 rounded-xl border ${darkMode ? 'bg-[#222] border-[#333] text-white' : 'bg-slate-50 border-slate-300 text-slate-900'} text-sm focus:outline-none focus:border-[#C5F36A] transition`}
              />
              <button 
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-[#A1A1A1] hover:text-white"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div className="flex items-center space-x-3 pt-2">
            <input 
              type="checkbox"
              id="terms"
              checked={agreeTerms}
              onChange={(e) => setAgreeTerms(e.target.checked)}
              className="w-4 h-4 rounded accent-[#C5F36A]"
            />
            <label htmlFor="terms" className="text-xs text-[#A1A1A1]">
              I agree to the <a href="#" className="text-[#C5F36A] underline">Terms of Service</a> and <a href="#" className="text-[#C5F36A] underline">Privacy Policy</a>
            </label>
          </div>

          <button 
            type="submit"
            disabled={loading}
            className="w-full py-4 rounded-xl bg-[#C5F36A] text-black font-bold text-sm hover:bg-[#b5e35a] shadow-lg shadow-[#C5F36A]/20 transition flex items-center justify-center space-x-2 mt-4"
          >
            <span>{loading ? 'Creating Account...' : 'Continue to Onboarding'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="text-center text-xs text-[#A1A1A1]">
          Already have an account?{' '}
          <button onClick={() => navigate('/login')} className="text-[#C5F36A] font-semibold hover:underline">
            Sign in
          </button>
        </div>
      </div>
    </div>
  );
};
