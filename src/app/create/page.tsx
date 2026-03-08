'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import CodePreview from '@/components/CodePreview';
import CodeBuddy from '@/components/CodeBuddy';
import XPPopup from '@/components/XPPopup';
import { generateCode } from '@/lib/ai-helper';
import { GAME_TEMPLATES } from '@/lib/mock-data';

type Step = 'choose' | 'customize' | 'preview';

export default function CreatePage() {
  const [step, setStep] = useState<Step>('choose');
  const [selectedTemplate, setSelectedTemplate] = useState<typeof GAME_TEMPLATES[0] | null>(null);
  const [customPrompt, setCustomPrompt] = useState('');
  const [generatedCode, setGeneratedCode] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [projectName, setProjectName] = useState('');
  const [showXP, setShowXP] = useState(false);
  const [buddyMood, setBuddyMood] = useState<'happy' | 'thinking' | 'celebrating' | 'idle'>('idle');

  const selectTemplate = (template: typeof GAME_TEMPLATES[0]) => {
    setSelectedTemplate(template);
    setCustomPrompt(template.prompt);
    setProjectName(`My ${template.name}`);
    setStep('customize');
  };

  const handleGenerate = async () => {
    if (!customPrompt.trim()) return;
    setIsGenerating(true);
    setBuddyMood('thinking');

    try {
      const result = await generateCode(customPrompt);
      setGeneratedCode(result.code);
      setStep('preview');
      setBuddyMood('celebrating');
      setShowXP(true);
      setTimeout(() => setShowXP(false), 2000);
    } catch {
      setBuddyMood('idle');
    }

    setIsGenerating(false);
    setTimeout(() => setBuddyMood('idle'), 3000);
  };

  const startOver = () => {
    setStep('choose');
    setSelectedTemplate(null);
    setGeneratedCode('');
    setCustomPrompt('');
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-4">
      <XPPopup amount={50} show={showXP} />

      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black text-white">🎮 Game Builder</h1>
          <p className="text-indigo-400">Pick a template, customize with AI, and play!</p>
        </div>
        <CodeBuddy mood={buddyMood} size="sm" message={
          step === 'choose' ? 'Pick a game to start!' :
          step === 'customize' ? 'Make it your own!' : 'Your game is ready! 🎉'
        } />
      </div>

      {/* Step indicator */}
      <div className="mb-8 flex items-center justify-center gap-2">
        {[
          { key: 'choose', label: '1. Choose', icon: '🎯' },
          { key: 'customize', label: '2. Customize', icon: '✏️' },
          { key: 'preview', label: '3. Play!', icon: '🎮' },
        ].map((s, i) => (
          <div key={s.key} className="flex items-center gap-2">
            <div className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-bold ${
              step === s.key
                ? 'bg-indigo-600 text-white'
                : s.key === 'choose' || (s.key === 'customize' && step === 'preview')
                  ? 'bg-green-600/20 text-green-400'
                  : 'bg-indigo-900/30 text-indigo-500'
            }`}>
              <span>{s.icon}</span> {s.label}
            </div>
            {i < 2 && <div className="h-px w-8 bg-indigo-500/30" />}
          </div>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {step === 'choose' && (
          <motion.div
            key="choose"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {GAME_TEMPLATES.map((template, i) => (
                <motion.div
                  key={template.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.08 }}
                  whileHover={{ scale: 1.03, y: -4 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => selectTemplate(template)}
                  className="card-hover cursor-pointer rounded-2xl border border-indigo-500/20 bg-surface/60 p-6 text-center backdrop-blur-sm"
                >
                  <div className="mb-3 text-6xl">{template.icon}</div>
                  <h3 className="mb-1 text-xl font-bold text-white">{template.name}</h3>
                  <p className="text-sm text-indigo-300">{template.description}</p>
                </motion.div>
              ))}

              {/* Custom option */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 }}
                whileHover={{ scale: 1.03, y: -4 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  setSelectedTemplate(null);
                  setCustomPrompt('');
                  setProjectName('My Custom Game');
                  setStep('customize');
                }}
                className="card-hover cursor-pointer rounded-2xl border-2 border-dashed border-indigo-500/30 bg-surface/30 p-6 text-center"
              >
                <div className="mb-3 text-6xl">✨</div>
                <h3 className="mb-1 text-xl font-bold text-white">Custom Idea</h3>
                <p className="text-sm text-indigo-300">Describe your own game idea!</p>
              </motion.div>
            </div>
          </motion.div>
        )}

        {step === 'customize' && (
          <motion.div
            key="customize"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="mx-auto max-w-2xl"
          >
            <div className="rounded-2xl border border-indigo-500/20 bg-surface/60 p-6 backdrop-blur-sm">
              {selectedTemplate && (
                <div className="mb-4 flex items-center gap-3 rounded-xl bg-indigo-900/30 p-3">
                  <span className="text-3xl">{selectedTemplate.icon}</span>
                  <div>
                    <h3 className="font-bold text-white">{selectedTemplate.name}</h3>
                    <p className="text-xs text-indigo-400">{selectedTemplate.description}</p>
                  </div>
                </div>
              )}

              <div className="mb-4">
                <label className="mb-1 block text-sm font-bold text-indigo-300">Project Name</label>
                <input
                  value={projectName}
                  onChange={e => setProjectName(e.target.value)}
                  className="w-full rounded-xl border border-indigo-500/30 bg-indigo-950/50 px-4 py-2.5 text-white outline-none focus:border-indigo-400"
                  placeholder="Give your project a name..."
                />
              </div>

              <div className="mb-4">
                <label className="mb-1 block text-sm font-bold text-indigo-300">
                  Describe Your Game
                </label>
                <textarea
                  value={customPrompt}
                  onChange={e => setCustomPrompt(e.target.value)}
                  rows={4}
                  className="w-full resize-none rounded-xl border border-indigo-500/30 bg-indigo-950/50 px-4 py-3 text-white placeholder-indigo-500 outline-none focus:border-indigo-400"
                  placeholder="What should your game look like? What colors? What mechanics? Be creative!"
                />
              </div>

              <p className="mb-4 text-xs text-indigo-400">
                💡 Tip: The more detail you add, the better! Try adding colors, themes, or special features.
              </p>

              <div className="flex gap-3">
                <motion.button
                  whileTap={{ scale: 0.97 }}
                  onClick={startOver}
                  className="rounded-xl border border-indigo-500/30 px-6 py-2.5 font-bold text-indigo-300"
                >
                  ← Back
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={handleGenerate}
                  disabled={!customPrompt.trim() || isGenerating}
                  className="flex-1 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 py-2.5 font-bold text-white shadow-lg disabled:opacity-40"
                >
                  {isGenerating ? '⏳ Creating Your Game...' : '🚀 Build My Game!'}
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}

        {step === 'preview' && generatedCode && (
          <motion.div
            key="preview"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <div className="grid gap-4 lg:grid-cols-5">
              <div className="lg:col-span-3">
                <div className="rounded-2xl border border-indigo-500/20 bg-surface/60 p-4">
                  <div className="mb-3 flex items-center justify-between">
                    <h3 className="text-lg font-bold text-white">
                      {selectedTemplate?.icon || '🎮'} {projectName}
                    </h3>
                    <span className="rounded-full bg-green-500/20 px-2 py-0.5 text-xs text-green-400">
                      ● Live
                    </span>
                  </div>
                  <CodePreview code={generatedCode} className="aspect-[9/7]" />
                </div>
              </div>

              <div className="space-y-4 lg:col-span-2">
                <div className="rounded-2xl border border-indigo-500/20 bg-surface/60 p-4">
                  <h3 className="mb-3 font-bold text-white">🎉 Your game is ready!</h3>
                  <p className="mb-4 text-sm text-indigo-300">
                    Try playing it! Want to make changes? Edit your prompt below.
                  </p>
                  <textarea
                    value={customPrompt}
                    onChange={e => setCustomPrompt(e.target.value)}
                    rows={3}
                    className="mb-3 w-full resize-none rounded-xl border border-indigo-500/30 bg-indigo-950/50 px-3 py-2 text-sm text-white outline-none focus:border-indigo-400"
                  />
                  <div className="flex gap-2">
                    <motion.button
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={handleGenerate}
                      disabled={isGenerating}
                      className="flex-1 rounded-xl bg-indigo-600 py-2 text-sm font-bold text-white disabled:opacity-40"
                    >
                      {isGenerating ? '⏳' : '🔄 Regenerate'}
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={startOver}
                      className="rounded-xl border border-indigo-500/30 px-4 py-2 text-sm font-bold text-indigo-300"
                    >
                      🆕 New
                    </motion.button>
                  </div>
                </div>

                <div className="rounded-2xl border border-green-500/20 bg-green-900/10 p-4 text-center">
                  <div className="mb-2 text-3xl">🏆</div>
                  <p className="text-sm font-bold text-green-400">Game Created!</p>
                  <p className="text-xs text-green-300/70">+50 XP earned</p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
