import React, { useState } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, Camera, Dumbbell, Sparkles, TrendingUp, User, Settings, 
  LogOut, Menu, X, Sun, Moon, Bell, ChevronRight 
} from 'lucide-react';
import { authService } from '../services/authService';

interface DashboardLayoutProps {
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({ darkMode, setDarkMode }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const currentUser = authService.getCurrentUser();

  const handleLogout = () => {
    authService.logout();
    navigate('/');
  };

  const navItems = [
    { label: 'Overview', path: '/dashboard', icon: LayoutDashboard },
    { label: 'Scan My Space', path: '/scanner', icon: Camera },
    { label: 'Generate Workout', path: '/generator', icon: Sparkles },
    { label: 'My Workouts', path: '/workouts', icon: Dumbbell },
    { label: 'Progress & Stats', path: '/progress', icon: TrendingUp },
    { label: 'Profile & Goals', path: '/profile', icon: User },
  ];

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-[#111111] text-[#F5F5F0]' : 'bg-slate-50 text-slate-900'} flex transition-colors duration-300`}>
      {/* Sidebar - Desktop */}
      <aside className={`hidden md:flex flex-col w-72 border-r ${darkMode ? 'bg-[#151515] border-[#222]' : 'bg-white border-slate-200'} p-6 sticky top-0 h-screen z-40`}>
        {/* Brand */}
        <div className="flex items-center space-x-3 cursor-pointer mb-8" onClick={() => navigate('/dashboard')}>
          <div className="w-10 h-10 rounded-xl bg-[#C5F36A] flex items-center justify-center text-black font-black shadow-lg shadow-[#C5F36A]/20">
            <Dumbbell className="w-6 h-6" />
          </div>
          <div>
            <span className="text-lg font-bold tracking-tight">SpaceFit <span className="text-[#C5F36A]">AI 2</span></span>
            <span className="block text-[10px] tracking-widest text-[#A1A1A1] uppercase font-semibold">Spatial Fitness SaaS</span>
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 space-y-1.5">
          {navItems.map((item) => {
            const active = location.pathname === item.path;
            return (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-medium transition ${
                  active 
                    ? 'bg-[#C5F36A] text-black font-semibold shadow-lg shadow-[#C5F36A]/20' 
                    : darkMode ? 'text-[#A1A1A1] hover:bg-[#202020] hover:text-white' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <item.icon className={`w-5 h-5 ${active ? 'text-black' : ''}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* User Card & Logout */}
        <div className="pt-6 border-t border-current/10 space-y-4">
          <div className={`p-4 rounded-2xl border ${darkMode ? 'bg-[#1c1c1c] border-[#2a2a2a]' : 'bg-slate-100 border-slate-200'} flex items-center space-x-3`}>
            <div className="w-10 h-10 rounded-full bg-[#C5F36A] text-black font-bold flex items-center justify-center text-sm">
              {currentUser?.fullName?.charAt(0) || 'A'}
            </div>
            <div className="overflow-hidden flex-1">
              <h4 className="text-sm font-semibold truncate">{currentUser?.fullName || 'Alex Morgan'}</h4>
              <p className="text-xs text-[#A1A1A1] truncate">{currentUser?.fitnessGoal || 'Muscle Building'}</p>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-medium text-rose-400 hover:bg-rose-500/10 transition"
          >
            <LogOut className="w-5 h-5" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Mobile Sidebar Modal */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex">
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setSidebarOpen(false)} />
          <div className={`relative w-72 ${darkMode ? 'bg-[#151515]' : 'bg-white'} p-6 flex flex-col justify-between z-10 shadow-2xl`}>
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3" onClick={() => { navigate('/dashboard'); setSidebarOpen(false); }}>
                  <div className="w-9 h-9 rounded-xl bg-[#C5F36A] flex items-center justify-center text-black font-black">
                    <Dumbbell className="w-5 h-5" />
                  </div>
                  <span className="font-bold text-base">SpaceFit <span className="text-[#C5F36A]">AI 2</span></span>
                </div>
                <button onClick={() => setSidebarOpen(false)} className="p-2"><X className="w-5 h-5" /></button>
              </div>

              <nav className="space-y-1.5">
                {navItems.map((item) => {
                  const active = location.pathname === item.path;
                  return (
                    <button
                      key={item.path}
                      onClick={() => { navigate(item.path); setSidebarOpen(false); }}
                      className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-medium transition ${
                        active ? 'bg-[#C5F36A] text-black font-semibold' : darkMode ? 'text-[#A1A1A1] hover:bg-[#202020]' : 'text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      <item.icon className="w-5 h-5" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>

            <button
              onClick={handleLogout}
              className="w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-medium text-rose-400 hover:bg-rose-500/10 transition"
            >
              <LogOut className="w-5 h-5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header */}
        <header className={`h-20 border-b ${darkMode ? 'bg-[#151515]/80 border-[#222]' : 'bg-white/85 border-slate-200'} backdrop-blur-md px-6 flex items-center justify-between sticky top-0 z-30`}>
          <div className="flex items-center space-x-4">
            <button 
              onClick={() => setSidebarOpen(true)}
              className="md:hidden p-2 rounded-xl border border-current/20"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div>
              <h2 className="text-lg font-bold">
                {location.pathname === '/dashboard' && 'Dashboard Overview'}
                {location.pathname === '/scanner' && 'AI Room Scanner'}
                {location.pathname === '/generator' && 'AI Workout Generator'}
                {location.pathname === '/workouts' && 'My Workout Library'}
                {location.pathname === '/progress' && 'Progress & Analytics'}
                {location.pathname === '/profile' && 'Profile & Equipment'}
              </h2>
              <p className="text-xs text-[#A1A1A1]">Welcome back, {currentUser?.fullName || 'Athlete'}</p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <button 
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2.5 rounded-xl border ${darkMode ? 'border-[#333] bg-[#202020] text-amber-400' : 'border-slate-200 bg-slate-100 text-slate-700'} hover:scale-105 transition`}
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <div className={`hidden sm:flex items-center space-x-2 px-3 py-1.5 rounded-xl border ${darkMode ? 'border-[#333] bg-[#1a1a1a]' : 'border-slate-200 bg-slate-100'} text-xs font-semibold text-[#C5F36A]`}>
              <Sparkles className="w-3.5 h-3.5" />
              <span>AI Engine Active</span>
            </div>
          </div>
        </header>

        {/* Outlet Content */}
        <main className="flex-1 p-6 lg:p-10 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
