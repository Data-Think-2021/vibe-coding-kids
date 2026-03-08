/**
 * Simple client-side state store using React context.
 * Persists to localStorage for demo purposes.
 */

import { User, Project } from './types';
import { CURRENT_USER, SAMPLE_PROJECTS } from './mock-data';

const STORAGE_KEY = 'vibeCode_user';
const PROJECTS_KEY = 'vibeCode_projects';

export function loadUser(): User {
  if (typeof window === 'undefined') return CURRENT_USER;
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : CURRENT_USER;
  } catch {
    return CURRENT_USER;
  }
}

export function saveUser(user: User): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
}

export function addXP(amount: number): User {
  const user = loadUser();
  user.xp += amount;
  // Simple level-up check
  while (user.xp >= user.xpToNextLevel && user.level < 20) {
    user.level++;
    const nextThreshold = Math.floor(user.xpToNextLevel * 1.4);
    user.xpToNextLevel = nextThreshold;
  }
  saveUser(user);
  return user;
}

export function loadProjects(): Project[] {
  if (typeof window === 'undefined') return SAMPLE_PROJECTS;
  try {
    const stored = localStorage.getItem(PROJECTS_KEY);
    return stored ? JSON.parse(stored) : SAMPLE_PROJECTS;
  } catch {
    return SAMPLE_PROJECTS;
  }
}

export function saveProject(project: Project): void {
  const projects = loadProjects();
  projects.unshift(project);
  if (typeof window !== 'undefined') {
    localStorage.setItem(PROJECTS_KEY, JSON.stringify(projects));
  }
}
