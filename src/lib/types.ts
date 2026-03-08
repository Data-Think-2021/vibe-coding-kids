export interface User {
  id: string;
  username: string;
  avatar: string;
  level: number;
  xp: number;
  xpToNextLevel: number;
  streak: number;
  badges: Badge[];
  projects: Project[];
  completedChallenges: string[];
  joinedAt: string;
}

export interface Badge {
  id: string;
  name: string;
  icon: string;
  description: string;
  unlockedAt?: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  code: string;
  prompt: string;
  authorId: string;
  authorName: string;
  authorAvatar: string;
  thumbnail: string;
  likes: number;
  remixes: number;
  tags: string[];
  createdAt: string;
  type: 'game' | 'app' | 'animation' | 'art';
}

export interface Challenge {
  id: string;
  title: string;
  description: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  xpReward: number;
  badgeReward?: Badge;
  prompt: string;
  hints: string[];
  category: string;
  icon: string;
  completed?: boolean;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  code?: string;
  timestamp: number;
}

export interface LeaderboardEntry {
  rank: number;
  user: User;
  weeklyXp: number;
}
