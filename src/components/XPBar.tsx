'use client';

import { motion } from 'framer-motion';
import { getLevelTitle, getLevelColor } from '@/lib/gamification';

interface XPBarProps {
  level: number;
  currentXp: number;
  maxXp: number;
  showLabel?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export default function XPBar({ level, currentXp, maxXp, showLabel = true, size = 'md' }: XPBarProps) {
  const percentage = Math.min((currentXp / maxXp) * 100, 100);
  const colorClass = getLevelColor(level);
  const title = getLevelTitle(level);

  const heights = { sm: 'h-2', md: 'h-3', lg: 'h-4' };

  return (
    <div className="w-full">
      {showLabel && (
        <div className="mb-1 flex items-center justify-between text-sm">
          <div className="flex items-center gap-2">
            <span className={`rounded-md bg-gradient-to-r ${colorClass} px-2 py-0.5 text-xs font-bold text-white`}>
              LVL {level}
            </span>
            <span className="text-indigo-300">{title}</span>
          </div>
          <span className="text-indigo-400">
            {currentXp} / {maxXp} XP
          </span>
        </div>
      )}
      <div className={`${heights[size]} w-full overflow-hidden rounded-full bg-indigo-950`}>
        <motion.div
          className={`h-full rounded-full bg-gradient-to-r ${colorClass}`}
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 1, ease: 'easeOut' }}
        />
      </div>
    </div>
  );
}
