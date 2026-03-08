'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CHALLENGES, CURRENT_USER } from '@/lib/mock-data';
import { Challenge } from '@/lib/types';
import CodePreview from '@/components/CodePreview';
import CodeBuddy from '@/components/CodeBuddy';
import XPPopup from '@/components/XPPopup';
import { generateCode } from '@/lib/ai-helper';

type Filter = 'all' | 'beginner' | 'intermediate' | 'advanced';

export default function ChallengesPage() {
  const [filter, setFilter] = useState<Filter>('all');
  const [activeChallenge, setActiveChallenge] = useState<Challenge | null>(null);
  const [userPrompt, setUserPrompt] = useState('');
  const [generatedCode, setGeneratedCode] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [showXP, setShowXP] = useState(false);
  const [xpAmount, setXpAmount] = useState(0);
  const [hintsRevealed, setHintsRevealed] = useState(0);
  const [completed, setCompleted] = useState<Set<string>>(new Set(CURRENT_USER.completedChallenges));

  const filtered = CHALLENGES.filter(c => filter === 'all' || c.difficulty === filter);

  const FILTERS: { value: Filter; label: string; color: string }[] = [
    { value: 'all', label: '🎯 All', color: 'text-white' },
    { value: 'beginner', label: '🌱 Beginner', color: 'text-green-400' },
    { value: 'intermediate', label: '⚡ Intermediate', color: 'text-yellow-400' },
    { value: 'advanced', label: '🔥 Advanced', color: 'text-red-400' },
  ];

  const startChallenge = (challenge: Challenge) => {
    setActiveChallenge(challenge);
    setUserPrompt(challenge.prompt);
    setGeneratedCode('');
    setHintsRevealed(0);
  };

  const handleGenerate = async () => {
    if (!userPrompt.trim() || isGenerating) return;
    setIsGenerating(true);
    try {
      const result = await generateCode(userPrompt);
      setGeneratedCode(result.code);
    } catch {
      // handled silently
    }
    setIsGenerating(false);
  };

  const completeChallenge = () => {
    if (!activeChallenge) return;
    setCompleted(prev => new Set(prev).add(activeChallenge.id));
    setXpAmount(activeChallenge.xpReward);
    setShowXP(true);
    setTimeout(() => setShowXP(false), 2000);
    setTimeout(() => setActiveChallenge(null), 2500);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-4">
      <XPPopup amount={xpAmount} show={showXP} />

      <AnimatePresence mode="wait">
        {activeChallenge ? (
          /* Active challenge view */
          <motion.div
            key="active"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            <button
              onClick={() => setActiveChallenge(null)}
              className="mb-4 flex items-center gap-2 text-sm text-indigo-400 hover:text-white"
            >
              ← Back to challenges
            </button>

            <div className="mb-6 flex items-start justify-between">
              <div>
                <div className="mb-2 flex items-center gap-3">
                  <span className="text-4xl">{activeChallenge.icon}</span>
                  <div>
                    <h1 className="text-2xl font-black text-white">{activeChallenge.title}</h1>
                    <span className={`text-sm font-bold ${
                      activeChallenge.difficulty === 'beginner' ? 'text-green-400' :
                      activeChallenge.difficulty === 'intermediate' ? 'text-yellow-400' : 'text-red-400'
                    }`}>
                      {activeChallenge.difficulty.toUpperCase()} • +{activeChallenge.xpReward} XP
                    </span>
                  </div>
                </div>
                <p className="text-indigo-300">{activeChallenge.description}</p>
              </div>
              <CodeBuddy mood="happy" size="sm" message="You got this! Try writing your prompt below." />
            </div>

            <div className="grid gap-4 lg:grid-cols-2">
              {/* Prompt area */}
              <div className="space-y-4">
                <div className="rounded-2xl border border-indigo-500/20 bg-surface/60 p-4">
                  <h3 className="mb-3 font-bold text-white">✏️ Your Prompt</h3>
                  <textarea
                    value={userPrompt}
                    onChange={e => setUserPrompt(e.target.value)}
                    rows={4}
                    className="w-full resize-none rounded-xl border border-indigo-500/30 bg-indigo-950/50 px-4 py-3 text-sm text-white placeholder-indigo-500 outline-none focus:border-indigo-400"
                    placeholder="Describe what you want to build..."
                  />
                  <div className="mt-3 flex gap-2">
                    <motion.button
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={handleGenerate}
                      disabled={isGenerating}
                      className="flex-1 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 py-2.5 font-bold text-white disabled:opacity-40"
                    >
                      {isGenerating ? '⏳ Generating...' : '🚀 Generate Code'}
                    </motion.button>
                  </div>
                </div>

                {/* Hints */}
                <div className="rounded-2xl border border-indigo-500/20 bg-surface/60 p-4">
                  <h3 className="mb-3 font-bold text-white">💡 Hints</h3>
                  <div className="space-y-2">
                    {activeChallenge.hints.map((hint, i) => (
                      <div key={i}>
                        {i < hintsRevealed ? (
                          <motion.div
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="rounded-lg bg-indigo-900/30 px-3 py-2 text-sm text-indigo-200"
                          >
                            {hint}
                          </motion.div>
                        ) : (
                          <button
                            onClick={() => setHintsRevealed(i + 1)}
                            className="w-full rounded-lg border border-dashed border-indigo-500/30 px-3 py-2 text-sm text-indigo-500 hover:border-indigo-400/50 hover:text-indigo-300"
                          >
                            🔒 Reveal Hint {i + 1}
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {generatedCode && (
                  <motion.button
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={completeChallenge}
                    className="w-full rounded-2xl bg-gradient-to-r from-green-500 to-emerald-500 py-3 text-lg font-black text-white shadow-lg"
                  >
                    ✅ Complete Challenge (+{activeChallenge.xpReward} XP)
                  </motion.button>
                )}
              </div>

              {/* Preview */}
              <div className="rounded-2xl border border-indigo-500/20 bg-surface/60 p-4">
                <h3 className="mb-3 font-bold text-white">👁 Preview</h3>
                {generatedCode ? (
                  <CodePreview code={generatedCode} className="aspect-[9/8]" />
                ) : (
                  <div className="flex aspect-[9/8] items-center justify-center rounded-xl border-2 border-dashed border-indigo-500/20">
                    <div className="text-center">
                      <div className="mb-2 text-4xl">🎮</div>
                      <p className="text-sm text-indigo-400">Generate code to see preview</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        ) : (
          /* Challenge list view */
          <motion.div
            key="list"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-black text-white">🏆 Challenges</h1>
                <p className="text-indigo-400">Complete missions, earn XP, unlock badges!</p>
              </div>
              <div className="hidden items-center gap-2 rounded-xl bg-surface/60 p-1 md:flex">
                {FILTERS.map(f => (
                  <motion.button
                    key={f.value}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setFilter(f.value)}
                    className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
                      filter === f.value
                        ? 'bg-indigo-600 text-white'
                        : 'text-indigo-400 hover:text-white'
                    }`}
                  >
                    {f.label}
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Progress bar */}
            <div className="mb-8 rounded-2xl border border-indigo-500/20 bg-surface/60 p-4">
              <div className="mb-2 flex items-center justify-between text-sm">
                <span className="text-indigo-300">Challenge Progress</span>
                <span className="font-bold text-white">
                  {completed.size} / {CHALLENGES.length} completed
                </span>
              </div>
              <div className="h-3 overflow-hidden rounded-full bg-indigo-950">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-green-500 to-emerald-400"
                  initial={{ width: 0 }}
                  animate={{ width: `${(completed.size / CHALLENGES.length) * 100}%` }}
                  transition={{ duration: 1 }}
                />
              </div>
            </div>

            {/* Mobile filter */}
            <div className="mb-4 flex gap-2 overflow-x-auto md:hidden">
              {FILTERS.map(f => (
                <button
                  key={f.value}
                  onClick={() => setFilter(f.value)}
                  className={`whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-medium ${
                    filter === f.value
                      ? 'bg-indigo-600 text-white'
                      : 'bg-surface/60 text-indigo-400'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            {/* Challenge cards */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((challenge, i) => {
                const isComplete = completed.has(challenge.id);
                return (
                  <motion.div
                    key={challenge.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    whileHover={{ scale: 1.02 }}
                    onClick={() => !isComplete && startChallenge(challenge)}
                    className={`card-hover cursor-pointer rounded-2xl border p-5 ${
                      isComplete
                        ? 'border-green-500/30 bg-green-900/10'
                        : 'border-indigo-500/20 bg-surface/60'
                    }`}
                  >
                    <div className="mb-3 flex items-center justify-between">
                      <span className="text-3xl">{challenge.icon}</span>
                      {isComplete ? (
                        <span className="rounded-full bg-green-500/20 px-2 py-0.5 text-xs font-bold text-green-400">
                          ✅ Done
                        </span>
                      ) : (
                        <span className={`rounded-full px-2 py-0.5 text-xs font-bold ${
                          challenge.difficulty === 'beginner' ? 'bg-green-500/20 text-green-400' :
                          challenge.difficulty === 'intermediate' ? 'bg-yellow-500/20 text-yellow-400' :
                          'bg-red-500/20 text-red-400'
                        }`}>
                          {challenge.difficulty}
                        </span>
                      )}
                    </div>

                    <h3 className="mb-1 text-lg font-bold text-white">{challenge.title}</h3>
                    <p className="mb-3 text-sm text-indigo-300">{challenge.description}</p>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="rounded-full bg-indigo-900/50 px-2 py-0.5 text-xs text-indigo-400">
                          {challenge.category}
                        </span>
                      </div>
                      <span className="text-sm font-bold text-yellow-400">
                        +{challenge.xpReward} XP
                      </span>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
