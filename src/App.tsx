import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { LandingPage } from './pages/LandingPage';
import { LoginPage } from './pages/LoginPage';
import { SignupPage } from './pages/SignupPage';
import { OnboardingPage } from './pages/OnboardingPage';
import { DashboardLayout } from './components/DashboardLayout';
import { DashboardPage } from './pages/DashboardPage';
import { ScannerPage } from './pages/ScannerPage';
import { WorkoutGeneratorPage } from './pages/WorkoutGeneratorPage';
import { WorkoutSessionPage } from './pages/WorkoutSessionPage';
import { WorkoutsLibraryPage } from './pages/WorkoutsLibraryPage';
import { ProgressPage } from './pages/ProgressPage';
import { ProfilePage } from './pages/ProfilePage';

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('spacefit_theme_v2');
    return saved !== null ? JSON.parse(saved) : true; // Default dark mode as requested
  });

  useEffect(() => {
    localStorage.setItem('spacefit_theme_v2', JSON.stringify(darkMode));
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage darkMode={darkMode} setDarkMode={setDarkMode} />} />
        <Route path="/login" element={<LoginPage darkMode={darkMode} />} />
        <Route path="/signup" element={<SignupPage darkMode={darkMode} />} />
        <Route path="/onboarding" element={<OnboardingPage darkMode={darkMode} />} />

        {/* Dashboard Layout Routes */}
        <Route element={<DashboardLayout darkMode={darkMode} setDarkMode={setDarkMode} />}>
          <Route path="/dashboard" element={<DashboardPage darkMode={darkMode} />} />
          <Route path="/scanner" element={<ScannerPage darkMode={darkMode} />} />
          <Route path="/generator" element={<WorkoutGeneratorPage darkMode={darkMode} />} />
          <Route path="/workouts" element={<WorkoutsLibraryPage darkMode={darkMode} />} />
          <Route path="/progress" element={<ProgressPage darkMode={darkMode} />} />
          <Route path="/profile" element={<ProfilePage darkMode={darkMode} />} />
        </Route>

        <Route path="/workout-session" element={<WorkoutSessionPage darkMode={darkMode} />} />
      </Routes>
    </BrowserRouter>
  );
}
