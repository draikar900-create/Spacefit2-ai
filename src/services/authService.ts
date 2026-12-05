import { UserProfile } from '../types';
import { INITIAL_USER } from '../data/mockData';

const USER_KEY = 'spacefit_user_v2';
const TOKEN_KEY = 'spacefit_token_v2';

export const authService = {
  getCurrentUser(): UserProfile | null {
    try {
      const data = localStorage.getItem(USER_KEY);
      if (!data) return INITIAL_USER; // Default demo user so app is immediately usable
      return JSON.parse(data);
    } catch {
      return INITIAL_USER;
    }
  },

  setCurrentUser(user: UserProfile): void {
    localStorage.setItem(USER_KEY, JSON.stringify(user));
    localStorage.setItem(TOKEN_KEY, 'demo-jwt-token-spacefit-2026');
  },

  isAuthenticated(): boolean {
    return !!localStorage.getItem(TOKEN_KEY) || true; // Always true with demo fallback
  },

  login(email: string, _pass: string): UserProfile {
    const existing = this.getCurrentUser();
    const updated: UserProfile = existing ? { ...existing, email } : {
      ...INITIAL_USER,
      email,
      fullName: email.split('@')[0].replace('.', ' ')
    };
    this.setCurrentUser(updated);
    return updated;
  },

  signup(fullName: string, email: string, _pass: string): UserProfile {
    const newUser: UserProfile = {
      id: `usr-${Date.now()}`,
      fullName,
      email,
      age: 25,
      fitnessLevel: 'Beginner',
      fitnessGoal: 'General Fitness',
      experienceYears: 1,
      preferredDuration: 30,
      weeklyFrequency: 3,
      availableEquipment: ['Yoga Mat', 'Open Floor Space', 'Water Bottles (Light Weights)'],
      createdAt: new Date().toISOString()
    };
    this.setCurrentUser(newUser);
    return newUser;
  },

  updateProfile(updates: Partial<UserProfile>): UserProfile {
    const current = this.getCurrentUser() || INITIAL_USER;
    const updated = { ...current, ...updates };
    this.setCurrentUser(updated);
    return updated;
  },

  logout(): void {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  }
};
