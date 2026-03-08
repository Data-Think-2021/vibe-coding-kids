'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import CodeBuddy from '@/components/CodeBuddy';
import ProjectCard from '@/components/ProjectCard';
import { SAMPLE_PROJECTS, CHALLENGES } from '@/lib/mock-data';

const FLOATING_EMOJIS = ['🚀', '🎮', '⚡', '🎨', '🌟', '🔥', '💎', '🦄'];

const FEATURES = [
  {
    icon: '🧪',
    title: 'AI Playground',
    desc: 'Describe what you want to build and watch AI create it instantly!',
    color: 'from-blue-500 to-cyan-400',
    href: '/playground',
  },
  {
    icon: '🎮',
    title: 'Game Builder',
    desc: 'Create games like Snake, Flappy Bird, and more with just words!',
    color: 'from-purple-500 to-pink-400',
    href: '/create',
  },
  {
    icon: '🏆',
    title: 'Challenges',
    desc: 'Complete coding missions, earn XP, and unlock awesome badges!',
    color: 'from-orange-500 to-yellow-400',
    href: '/challenges',
  },
  {
    icon: '🔄',
    title: 'Remix & Share',
    desc: 'Discover projects by other kids, remix them and make them yours!',
    color: 'from-green-500 to-emerald-400',
    href: '/remix',
  },
];

export default function HomePage() {
  return (
    <div className="relative overflow-hidden">
      {/* Floating background emojis */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {FLOATING_EMOJIS.map((emoji, i) => (
          <motion.div
            key={i}
            className="absolute text-4xl opacity-10"
            style={{
              left: `${10 + (i * 12) % 80}%`,
              top: `${5 + (i * 17) % 60}%`,
            }}
            animate={{
              y: [0, -20, 0],
              rotate: [0, 10, -10, 0],
            }}
            transition={{
              duration: 4 + i,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: i * 0.5,
            }}
          >
            {emoji}
          </motion.div>
        ))}
      </div>

      {/* Hero */}
      <section className="relative mx-auto max-w-6xl px-4 py-12 text-center md:py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="mb-6 flex justify-center">
            <CodeBuddy mood="happy" size="lg" message="Welcome to VibeCode! Let's build something amazing!" />
          </div>

          <h1 className="mb-4 text-5xl font-black leading-tight md:text-7xl">
            <span className="text-gradient">Code with Vibes,</span>
            <br />
            <span className="text-white">Not Textbooks</span> ✨
          </h1>

          <p className="mx-auto mb-8 max-w-2xl text-lg text-indigo-300 md:text-xl">
            Tell AI what you want to build. Watch it come to life. Remix, share, and level up.
            No boring lectures — just pure creative fun!
          </p>

          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href="/playground">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="glow-purple rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 px-8 py-4 text-lg font-bold text-white shadow-xl"
              >
                🚀 Start Building
              </motion.button>
            </Link>
            <Link href="/challenges">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="rounded-2xl border-2 border-indigo-500/30 bg-surface/50 px-8 py-4 text-lg font-bold text-indigo-200 backdrop-blur-sm"
              >
                🏆 Try a Challenge
              </motion.button>
            </Link>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mx-auto mt-12 grid max-w-xl grid-cols-3 gap-4"
        >
          {[
            { label: 'Projects Built', value: '2,847', icon: '🎯' },
            { label: 'Active Coders', value: '1,234', icon: '👩‍💻' },
            { label: 'Challenges Done', value: '5,621', icon: '✅' },
          ].map((stat, i) => (
            <div key={i} className="rounded-2xl border border-indigo-500/20 bg-surface/50 p-4 backdrop-blur-sm">
              <div className="text-2xl">{stat.icon}</div>
              <div className="mt-1 text-xl font-black text-white">{stat.value}</div>
              <div className="text-xs text-indigo-400">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-6xl px-4 py-12">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-8 text-center text-3xl font-black text-white md:text-4xl"
        >
          What Can You Do? 🤔
        </motion.h2>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feature, i) => (
            <Link key={i} href={feature.href}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ scale: 1.03, y: -4 }}
                className="card-hover h-full rounded-2xl border border-indigo-500/20 bg-surface/60 p-6 backdrop-blur-sm"
              >
                <div className={`mb-3 inline-flex rounded-xl bg-gradient-to-r ${feature.color} p-3 text-3xl`}>
                  {feature.icon}
                </div>
                <h3 className="mb-2 text-lg font-bold text-white">{feature.title}</h3>
                <p className="text-sm text-indigo-300">{feature.desc}</p>
              </motion.div>
            </Link>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-4xl px-4 py-12">
        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-10 text-center text-3xl font-black text-white md:text-4xl"
        >
          How Vibe Coding Works ⚡
        </motion.h2>

        <div className="grid gap-6 md:grid-cols-3">
          {[
            { step: '1', emoji: '💬', title: 'Describe It', desc: 'Tell the AI what you want to build in plain English' },
            { step: '2', emoji: '✨', title: 'AI Creates It', desc: 'Watch as AI generates working code in seconds' },
            { step: '3', emoji: '🎨', title: 'Make It Yours', desc: 'Edit the prompt, remix, and share your creation' },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="relative rounded-2xl border border-indigo-500/20 bg-surface/60 p-6 text-center"
            >
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 text-xl font-black text-white">
                {item.step}
              </div>
              <div className="mb-2 text-4xl">{item.emoji}</div>
              <h3 className="mb-1 text-lg font-bold text-white">{item.title}</h3>
              <p className="text-sm text-indigo-300">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured projects */}
      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="mb-8 flex items-center justify-between">
          <h2 className="text-3xl font-black text-white">Trending Projects 🔥</h2>
          <Link href="/remix">
            <motion.button
              whileHover={{ scale: 1.05 }}
              className="rounded-xl border border-indigo-500/30 px-4 py-2 text-sm font-bold text-indigo-300"
            >
              See all →
            </motion.button>
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SAMPLE_PROJECTS.slice(0, 3).map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </section>

      {/* Upcoming Challenges */}
      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="mb-8 flex items-center justify-between">
          <h2 className="text-3xl font-black text-white">Try a Challenge 🏆</h2>
          <Link href="/challenges">
            <motion.button
              whileHover={{ scale: 1.05 }}
              className="rounded-xl border border-indigo-500/30 px-4 py-2 text-sm font-bold text-indigo-300"
            >
              All challenges →
            </motion.button>
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CHALLENGES.slice(0, 3).map((challenge, i) => (
            <motion.div
              key={challenge.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <Link href={`/challenges`}>
                <div className="card-hover rounded-2xl border border-indigo-500/20 bg-surface/60 p-5 backdrop-blur-sm">
                  <div className="mb-2 flex items-center gap-3">
                    <span className="text-3xl">{challenge.icon}</span>
                    <div>
                      <h3 className="font-bold text-white">{challenge.title}</h3>
                      <span className={`text-xs font-bold ${
                        challenge.difficulty === 'beginner' ? 'text-green-400' :
                        challenge.difficulty === 'intermediate' ? 'text-yellow-400' : 'text-red-400'
                      }`}>
                        {challenge.difficulty.toUpperCase()}
                      </span>
                    </div>
                  </div>
                  <p className="mb-3 text-sm text-indigo-300">{challenge.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-yellow-400">+{challenge.xpReward} XP</span>
                    <span className="text-sm text-indigo-400">Start →</span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-3xl px-4 py-16 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="rounded-3xl border border-indigo-500/20 bg-gradient-to-br from-indigo-900/50 to-purple-900/50 p-10 backdrop-blur-sm"
        >
          <div className="mb-4 text-5xl">🎯</div>
          <h2 className="mb-3 text-3xl font-black text-white">Ready to Start Coding?</h2>
          <p className="mb-6 text-indigo-300">Join thousands of kids who are building amazing things with AI!</p>
          <Link href="/playground">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="animate-pulse-glow rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 px-10 py-4 text-lg font-bold text-white"
            >
              🚀 Launch the Playground
            </motion.button>
          </Link>
        </motion.div>
      </section>
    </div>
  );
}
