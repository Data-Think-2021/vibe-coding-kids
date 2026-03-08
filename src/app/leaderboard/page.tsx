'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { LEADERBOARD, CURRENT_USER } from '@/lib/mock-data';
import { getLevelColor, getLevelTitle } from '@/lib/gamification';
import XPBar from '@/components/XPBar';

type TimeFrame = 'weekly' | 'monthly' | 'allTime';

export default function LeaderboardPage() {
  const [timeFrame, setTimeFrame] = useState<TimeFrame>('weekly');

  const topThree = LEADERBOARD.slice(0, 3);
  const rest = LEADERBOARD.slice(3);

  return (
    <div className="mx-auto max-w-4xl px-4 py-4">
      <div className="mb-6 text-center">
        <h1 className="text-3xl font-black text-white">📊 Leaderboard</h1>
        <p className="text-indigo-400">See who&apos;s leading the vibe coding charge!</p>
      </div>

      {/* Time frame toggle */}
      <div className="mb-8 flex justify-center">
        <div className="inline-flex rounded-xl bg-surface/60 p-1">
          {([
            { value: 'weekly', label: '📅 This Week' },
            { value: 'monthly', label: '📆 This Month' },
            { value: 'allTime', label: '🏆 All Time' },
          ] as { value: TimeFrame; label: string }[]).map(tf => (
            <motion.button
              key={tf.value}
              whileTap={{ scale: 0.95 }}
              onClick={() => setTimeFrame(tf.value)}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                timeFrame === tf.value
                  ? 'bg-indigo-600 text-white'
                  : 'text-indigo-400 hover:text-white'
              }`}
            >
              {tf.label}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Top 3 podium */}
      <div className="mb-8 flex items-end justify-center gap-3 md:gap-6">
        {[topThree[1], topThree[0], topThree[2]].map((entry, i) => {
          if (!entry) return null;
          const isFirst = i === 1;
          const rankEmoji = ['🥈', '🥇', '🥉'][i];
          const colorClass = getLevelColor(entry.user.level);

          return (
            <motion.div
              key={entry.user.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.15 }}
              className={`flex flex-col items-center ${isFirst ? 'order-2' : i === 0 ? 'order-1' : 'order-3'}`}
            >
              <motion.div
                animate={isFirst ? { y: [0, -5, 0] } : {}}
                transition={{ duration: 2, repeat: Infinity }}
                className="mb-2 text-2xl"
              >
                {rankEmoji}
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05 }}
                className={`flex ${isFirst ? 'h-16 w-16 md:h-20 md:w-20' : 'h-14 w-14 md:h-16 md:w-16'} items-center justify-center rounded-2xl bg-gradient-to-br ${colorClass} text-3xl shadow-xl md:text-4xl`}
              >
                {entry.user.avatar}
              </motion.div>

              <h3 className={`mt-2 font-bold text-white ${isFirst ? 'text-lg' : 'text-sm'}`}>
                {entry.user.username}
              </h3>
              <span className="text-xs text-indigo-400">Lvl {entry.user.level}</span>
              <span className="mt-1 text-sm font-bold text-yellow-400">{entry.weeklyXp} XP</span>

              <div className={`mt-2 rounded-t-xl ${
                isFirst ? 'h-28 w-24 md:h-36 md:w-28' : i === 0 ? 'h-20 w-20 md:h-24 md:w-24' : 'h-14 w-20 md:h-16 md:w-24'
              } bg-gradient-to-t ${colorClass} opacity-30`} />
            </motion.div>
          );
        })}
      </div>

      {/* Remaining ranks */}
      <div className="space-y-2">
        {rest.map((entry, i) => {
          const isCurrentUser = entry.user.id === CURRENT_USER.id;
          const colorClass = getLevelColor(entry.user.level);

          return (
            <motion.div
              key={entry.user.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + i * 0.08 }}
              className={`flex items-center gap-4 rounded-2xl border p-4 ${
                isCurrentUser
                  ? 'border-indigo-400/40 bg-indigo-900/30'
                  : 'border-indigo-500/20 bg-surface/60'
              }`}
            >
              <span className="w-8 text-center text-lg font-black text-indigo-400">
                #{entry.rank}
              </span>

              <div className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${colorClass} text-2xl`}>
                {entry.user.avatar}
              </div>

              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <h3 className="font-bold text-white">
                    {entry.user.username}
                    {isCurrentUser && <span className="ml-1 text-xs text-indigo-400">(you)</span>}
                  </h3>
                  <span className="rounded-full bg-indigo-900/50 px-2 py-0.5 text-xs text-indigo-400">
                    Lvl {entry.user.level}
                  </span>
                </div>
                <div className="mt-1 w-full max-w-xs">
                  <XPBar
                    level={entry.user.level}
                    currentXp={entry.weeklyXp}
                    maxXp={1000}
                    showLabel={false}
                    size="sm"
                  />
                </div>
              </div>

              <div className="text-right">
                <div className="text-lg font-black text-yellow-400">{entry.weeklyXp}</div>
                <div className="text-xs text-indigo-400">XP this week</div>
              </div>

              <div className="flex items-center gap-1 text-sm text-orange-400">
                🔥 {entry.user.streak}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Your position highlight */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="mt-8 rounded-2xl border border-indigo-500/20 bg-gradient-to-r from-indigo-900/50 to-purple-900/50 p-6 text-center"
      >
        <div className="mb-2 text-3xl">🎯</div>
        <h3 className="mb-1 text-lg font-bold text-white">You&apos;re ranked #{4}!</h3>
        <p className="mb-4 text-sm text-indigo-300">
          Complete more challenges to climb the ranks. You need {
            (LEADERBOARD[2]?.weeklyXp || 0) - (LEADERBOARD[3]?.weeklyXp || 0)
          } more XP to reach #{3}!
        </p>
        <motion.a
          href="/challenges"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="inline-block rounded-xl bg-indigo-600 px-6 py-2.5 font-bold text-white"
        >
          🏆 Do a Challenge
        </motion.a>
      </motion.div>
    </div>
  );
}
