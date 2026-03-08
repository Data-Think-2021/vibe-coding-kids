'use client';

import { motion } from 'framer-motion';
import { CURRENT_USER, SAMPLE_PROJECTS, CHALLENGES } from '@/lib/mock-data';
import { getLevelTitle, getLevelColor } from '@/lib/gamification';
import XPBar from '@/components/XPBar';
import BadgeDisplay from '@/components/BadgeDisplay';
import ProjectCard from '@/components/ProjectCard';

const AVATARS = ['🦊', '🐱', '🐼', '🦄', '🐉', '🤖', '👾', '🐺', '🦁', '🐸', '🦋', '🌟'];

export default function ProfilePage() {
  const user = CURRENT_USER;
  const levelColor = getLevelColor(user.level);
  const levelTitle = getLevelTitle(user.level);
  const completedChallenges = CHALLENGES.filter(c => user.completedChallenges.includes(c.id));
  const userProjects = SAMPLE_PROJECTS.slice(0, 2);

  const xpProgress = ((user.xp - 1700) / (user.xpToNextLevel - 1700)) * 100;

  return (
    <div className="mx-auto max-w-4xl px-4 py-4">
      {/* Hero card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6 rounded-3xl border border-indigo-500/20 bg-gradient-to-br from-surface/80 to-purple-900/30 p-6 backdrop-blur-sm md:p-8"
      >
        <div className="flex flex-col items-center gap-6 md:flex-row">
          {/* Avatar */}
          <motion.div
            whileHover={{ scale: 1.1, rotate: [0, -5, 5, 0] }}
            className={`flex h-24 w-24 items-center justify-center rounded-2xl bg-gradient-to-br ${levelColor} text-5xl shadow-xl md:h-28 md:w-28 md:text-6xl`}
          >
            {user.avatar}
          </motion.div>

          <div className="flex-1 text-center md:text-left">
            <h1 className="mb-1 text-3xl font-black text-white">{user.username}</h1>
            <div className="mb-3 flex flex-wrap items-center justify-center gap-2 md:justify-start">
              <span className={`rounded-full bg-gradient-to-r ${levelColor} px-3 py-0.5 text-sm font-bold text-white`}>
                Level {user.level}
              </span>
              <span className="text-sm text-indigo-300">{levelTitle}</span>
              <span className="flex items-center gap-1 text-sm text-orange-400">
                🔥 {user.streak} day streak
              </span>
            </div>

            <XPBar
              level={user.level}
              currentXp={user.xp - 1700}
              maxXp={user.xpToNextLevel - 1700}
              showLabel
              size="md"
            />
          </div>
        </div>

        {/* Stats row */}
        <div className="mt-6 grid grid-cols-4 gap-3">
          {[
            { label: 'Total XP', value: user.xp.toLocaleString(), icon: '⭐' },
            { label: 'Projects', value: userProjects.length.toString(), icon: '🎯' },
            { label: 'Challenges', value: completedChallenges.length.toString(), icon: '🏆' },
            { label: 'Badges', value: user.badges.length.toString(), icon: '🎖️' },
          ].map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.1 }}
              className="rounded-xl bg-indigo-900/30 p-3 text-center"
            >
              <div className="text-lg">{stat.icon}</div>
              <div className="text-lg font-black text-white">{stat.value}</div>
              <div className="text-[10px] text-indigo-400">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Badges */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mb-6 rounded-2xl border border-indigo-500/20 bg-surface/60 p-6 backdrop-blur-sm"
      >
        <h2 className="mb-4 text-xl font-black text-white">🎖️ Badges</h2>
        <BadgeDisplay badges={user.badges} size="md" />
      </motion.div>

      {/* Avatar picker */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mb-6 rounded-2xl border border-indigo-500/20 bg-surface/60 p-6 backdrop-blur-sm"
      >
        <h2 className="mb-4 text-xl font-black text-white">🎭 Choose Avatar</h2>
        <div className="flex flex-wrap gap-3">
          {AVATARS.map(avatar => (
            <motion.button
              key={avatar}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
              className={`flex h-14 w-14 items-center justify-center rounded-xl text-2xl transition-all ${
                avatar === user.avatar
                  ? 'bg-indigo-600 shadow-lg ring-2 ring-indigo-400'
                  : 'bg-indigo-900/30 hover:bg-indigo-800/40'
              }`}
            >
              {avatar}
            </motion.button>
          ))}
        </div>
      </motion.div>

      {/* Completed challenges */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="mb-6 rounded-2xl border border-indigo-500/20 bg-surface/60 p-6 backdrop-blur-sm"
      >
        <h2 className="mb-4 text-xl font-black text-white">🏆 Completed Challenges</h2>
        <div className="space-y-2">
          {completedChallenges.map(challenge => (
            <div
              key={challenge.id}
              className="flex items-center justify-between rounded-xl bg-green-900/10 p-3"
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">{challenge.icon}</span>
                <div>
                  <h4 className="font-bold text-white">{challenge.title}</h4>
                  <span className="text-xs text-green-400">{challenge.difficulty}</span>
                </div>
              </div>
              <span className="text-sm font-bold text-yellow-400">+{challenge.xpReward} XP</span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* My projects */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <h2 className="mb-4 text-xl font-black text-white">🎯 My Projects</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {userProjects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </motion.div>
    </div>
  );
}
