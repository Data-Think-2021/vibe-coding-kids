'use client';

import { motion } from 'framer-motion';
import { Badge } from '@/lib/types';

interface BadgeDisplayProps {
  badges: Badge[];
  size?: 'sm' | 'md' | 'lg';
  showName?: boolean;
}

export default function BadgeDisplay({ badges, size = 'md', showName = true }: BadgeDisplayProps) {
  const sizes = {
    sm: 'w-10 h-10 text-xl',
    md: 'w-14 h-14 text-2xl',
    lg: 'w-18 h-18 text-3xl',
  };

  return (
    <div className="flex flex-wrap gap-3">
      {badges.map((badge, i) => (
        <motion.div
          key={badge.id}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: i * 0.1, type: 'spring' }}
          className="group relative flex flex-col items-center"
        >
          <motion.div
            whileHover={{ scale: 1.2, rotate: [0, -10, 10, 0] }}
            className={`${sizes[size]} flex items-center justify-center rounded-xl border border-indigo-500/30 bg-gradient-to-br from-indigo-900/80 to-purple-900/80 shadow-lg`}
          >
            {badge.icon}
          </motion.div>
          {showName && (
            <span className="mt-1 text-center text-[10px] text-indigo-400">{badge.name}</span>
          )}

          {/* Tooltip */}
          <div className="pointer-events-none absolute -top-12 left-1/2 z-20 hidden w-36 -translate-x-1/2 rounded-lg bg-indigo-900/95 p-2 text-center text-xs text-white shadow-xl group-hover:block">
            {badge.description}
          </div>
        </motion.div>
      ))}
    </div>
  );
}
