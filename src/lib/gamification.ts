import { Badge } from './types';

export const LEVEL_THRESHOLDS = [
  0, 100, 250, 500, 800, 1200, 1700, 2300, 3000, 4000,
  5200, 6600, 8200, 10000, 12500, 15500, 19000, 23000, 28000, 35000,
];

export function getLevelFromXP(xp: number): { level: number; currentXp: number; xpToNext: number } {
  let level = 1;
  for (let i = 1; i < LEVEL_THRESHOLDS.length; i++) {
    if (xp >= LEVEL_THRESHOLDS[i]) {
      level = i + 1;
    } else {
      break;
    }
  }
  const currentThreshold = LEVEL_THRESHOLDS[level - 1] || 0;
  const nextThreshold = LEVEL_THRESHOLDS[level] || currentThreshold + 5000;
  return {
    level,
    currentXp: xp - currentThreshold,
    xpToNext: nextThreshold - currentThreshold,
  };
}

export function getLevelTitle(level: number): string {
  if (level <= 3) return 'Prompt Rookie';
  if (level <= 6) return 'Code Explorer';
  if (level <= 9) return 'Vibe Coder';
  if (level <= 12) return 'AI Wizard';
  if (level <= 15) return 'Prompt Master';
  if (level <= 18) return 'Code Legend';
  return 'Vibe Lord';
}

export function getLevelColor(level: number): string {
  if (level <= 3) return 'from-green-400 to-emerald-500';
  if (level <= 6) return 'from-blue-400 to-cyan-500';
  if (level <= 9) return 'from-purple-400 to-violet-500';
  if (level <= 12) return 'from-orange-400 to-amber-500';
  if (level <= 15) return 'from-pink-400 to-rose-500';
  if (level <= 18) return 'from-red-400 to-orange-500';
  return 'from-yellow-300 to-amber-400';
}

export const ALL_BADGES: Badge[] = [
  { id: 'first-prompt', name: 'First Prompt', icon: '🎯', description: 'Sent your first prompt to AI' },
  { id: 'game-maker', name: 'Game Maker', icon: '🎮', description: 'Built your first game' },
  { id: 'remix-king', name: 'Remix King', icon: '🔄', description: 'Remixed 5 projects' },
  { id: 'streak-3', name: 'On Fire', icon: '🔥', description: '3-day streak' },
  { id: 'streak-7', name: 'Unstoppable', icon: '⚡', description: '7-day streak' },
  { id: 'level-5', name: 'Rising Star', icon: '⭐', description: 'Reached level 5' },
  { id: 'level-10', name: 'Code Hero', icon: '🦸', description: 'Reached level 10' },
  { id: 'challenges-5', name: 'Challenge Accepted', icon: '🏆', description: 'Completed 5 challenges' },
  { id: 'challenges-10', name: 'Challenge Master', icon: '👑', description: 'Completed 10 challenges' },
  { id: 'popular', name: 'Popular Creator', icon: '💖', description: 'Got 50 likes on a project' },
  { id: 'bug-squasher', name: 'Bug Squasher', icon: '🐛', description: 'Used "Fix my code" 10 times' },
  { id: 'explorer', name: 'Explorer', icon: '🗺️', description: 'Tried all project types' },
];
