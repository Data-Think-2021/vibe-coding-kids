'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import CodePreview from '@/components/CodePreview';
import CodeBuddy from '@/components/CodeBuddy';
import XPPopup from '@/components/XPPopup';
import { generateCode, explainCode, fixCode, improveCode } from '@/lib/ai-helper';
import { PROMPT_SUGGESTIONS } from '@/lib/mock-data';
import { ChatMessage } from '@/lib/types';

export default function PlaygroundPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [currentCode, setCurrentCode] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [showCode, setShowCode] = useState(false);
  const [showXP, setShowXP] = useState(false);
  const [xpAmount, setXpAmount] = useState(0);
  const [buddyMood, setBuddyMood] = useState<'happy' | 'thinking' | 'celebrating' | 'idle'>('idle');
  const [buddyMsg, setBuddyMsg] = useState('');
  const chatEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Check for code query param (from project cards)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const code = params.get('code');
    if (code) {
      setCurrentCode(decodeURIComponent(code));
      setMessages([{
        id: 'init',
        role: 'assistant',
        content: 'Loaded a project! You can play with it in the preview, or modify it with a new prompt.',
        timestamp: Date.now(),
      }]);
    }
  }, []);

  const addMessage = (role: 'user' | 'assistant', content: string, code?: string): ChatMessage => {
    const msg: ChatMessage = {
      id: `msg-${Date.now()}-${Math.random()}`,
      role,
      content,
      code,
      timestamp: Date.now(),
    };
    setMessages(prev => [...prev, msg]);
    return msg;
  };

  const awardXP = (amount: number) => {
    setXpAmount(amount);
    setShowXP(true);
    setTimeout(() => setShowXP(false), 1500);
  };

  const handleSubmit = async () => {
    const prompt = input.trim();
    if (!prompt || isGenerating) return;

    setInput('');
    addMessage('user', prompt);
    setIsGenerating(true);
    setBuddyMood('thinking');
    setBuddyMsg('Hmm, let me think about that...');

    try {
      const result = await generateCode(prompt);
      setCurrentCode(result.code);
      addMessage('assistant', result.explanation, result.code);
      setBuddyMood('celebrating');
      setBuddyMsg('Ta-da! Check out your creation! 🎉');
      awardXP(25);
    } catch {
      addMessage('assistant', 'Oops! Something went wrong. Try again!');
      setBuddyMood('idle');
    }

    setIsGenerating(false);
    setTimeout(() => {
      setBuddyMood('idle');
      setBuddyMsg('');
    }, 3000);
  };

  const handleAction = async (action: 'explain' | 'fix' | 'improve') => {
    if (!currentCode || isGenerating) return;

    setIsGenerating(true);
    setBuddyMood('thinking');

    const labels = { explain: '🔍 Explaining...', fix: '🔧 Fixing...', improve: '✨ Making it cooler...' };
    setBuddyMsg(labels[action]);

    try {
      if (action === 'explain') {
        const explanation = await explainCode(currentCode);
        addMessage('assistant', explanation);
        awardXP(10);
      } else if (action === 'fix') {
        const result = await fixCode(currentCode);
        setCurrentCode(result.code);
        addMessage('assistant', result.explanation, result.code);
        awardXP(15);
      } else {
        const result = await improveCode(currentCode);
        setCurrentCode(result.code);
        addMessage('assistant', result.explanation, result.code);
        awardXP(20);
      }
      setBuddyMood('celebrating');
      setBuddyMsg('Done! 🎉');
    } catch {
      addMessage('assistant', 'Something went wrong, but don\'t worry — try again!');
    }

    setIsGenerating(false);
    setTimeout(() => { setBuddyMood('idle'); setBuddyMsg(''); }, 3000);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-4">
      <XPPopup amount={xpAmount} show={showXP} />

      {/* Header */}
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <h1 className="text-2xl font-black text-white md:text-3xl">
            🧪 AI Playground
          </h1>
          <CodeBuddy mood={buddyMood} size="sm" message={buddyMsg} />
        </div>

        <div className="flex items-center gap-2">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowCode(!showCode)}
            className={`rounded-xl px-4 py-2 text-sm font-bold transition-colors ${
              showCode
                ? 'bg-indigo-600 text-white'
                : 'border border-indigo-500/30 text-indigo-300'
            }`}
          >
            {showCode ? '👁 Hide Code' : '< > Show Code'}
          </motion.button>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {/* Chat panel */}
        <div className="flex flex-col rounded-2xl border border-indigo-500/20 bg-surface/60 backdrop-blur-sm">
          {/* Messages */}
          <div className="flex-1 space-y-3 overflow-y-auto p-4" style={{ maxHeight: '60vh' }}>
            {messages.length === 0 && (
              <div className="py-8 text-center">
                <div className="mb-4 text-5xl">💬</div>
                <h3 className="mb-2 text-lg font-bold text-white">What do you want to build?</h3>
                <p className="mb-6 text-sm text-indigo-400">
                  Describe your idea and AI will create it for you!
                </p>

                <div className="flex flex-wrap justify-center gap-2">
                  {PROMPT_SUGGESTIONS.slice(0, 6).map((suggestion, i) => (
                    <motion.button
                      key={i}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => { setInput(suggestion); inputRef.current?.focus(); }}
                      className="rounded-full border border-indigo-500/30 bg-indigo-900/30 px-3 py-1.5 text-xs text-indigo-300 transition-colors hover:border-indigo-400/50 hover:text-white"
                    >
                      {suggestion}
                    </motion.button>
                  ))}
                </div>
              </div>
            )}

            <AnimatePresence>
              {messages.map(msg => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-3 ${
                      msg.role === 'user'
                        ? 'bg-indigo-600 text-white'
                        : 'border border-indigo-500/20 bg-indigo-900/50 text-indigo-100'
                    }`}
                  >
                    {msg.role === 'assistant' && (
                      <div className="mb-1 flex items-center gap-1 text-xs text-indigo-400">
                        <span>🤖</span> CodeBuddy
                      </div>
                    )}
                    <p className="whitespace-pre-wrap text-sm">{msg.content}</p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {isGenerating && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex justify-start"
              >
                <div className="flex items-center gap-2 rounded-2xl border border-indigo-500/20 bg-indigo-900/50 px-4 py-3">
                  <motion.span
                    animate={{ opacity: [1, 0.3, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="text-sm text-indigo-300"
                  >
                    🤖 CodeBuddy is creating...
                  </motion.span>
                </div>
              </motion.div>
            )}

            <div ref={chatEndRef} />
          </div>

          {/* Quick actions */}
          {currentCode && (
            <div className="flex gap-2 border-t border-indigo-500/10 px-4 py-2">
              {[
                { label: '🔍 Explain', action: 'explain' as const },
                { label: '🔧 Fix', action: 'fix' as const },
                { label: '✨ Make Cooler', action: 'improve' as const },
              ].map(btn => (
                <motion.button
                  key={btn.action}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  disabled={isGenerating}
                  onClick={() => handleAction(btn.action)}
                  className="rounded-lg border border-indigo-500/20 bg-indigo-900/30 px-3 py-1.5 text-xs font-medium text-indigo-300 transition-colors hover:bg-indigo-800/40 disabled:opacity-40"
                >
                  {btn.label}
                </motion.button>
              ))}
            </div>
          )}

          {/* Input */}
          <div className="border-t border-indigo-500/10 p-4">
            <div className="flex items-end gap-2">
              <textarea
                ref={inputRef}
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Describe what you want to build..."
                rows={2}
                className="flex-1 resize-none rounded-xl border border-indigo-500/30 bg-indigo-950/50 px-4 py-3 text-sm text-white placeholder-indigo-500 outline-none focus:border-indigo-400"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleSubmit}
                disabled={!input.trim() || isGenerating}
                className="rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-3 font-bold text-white shadow-lg disabled:opacity-40"
              >
                {isGenerating ? '⏳' : '🚀'}
              </motion.button>
            </div>
          </div>
        </div>

        {/* Preview panel */}
        <div className="flex flex-col gap-4">
          <div className="rounded-2xl border border-indigo-500/20 bg-surface/60 p-4 backdrop-blur-sm">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="font-bold text-white">👁 Live Preview</h3>
              {currentCode && (
                <span className="rounded-full bg-green-500/20 px-2 py-0.5 text-xs text-green-400">
                  ● Running
                </span>
              )}
            </div>
            {currentCode ? (
              <CodePreview code={currentCode} className="aspect-[9/8]" />
            ) : (
              <div className="flex aspect-[9/8] items-center justify-center rounded-xl border-2 border-dashed border-indigo-500/20 bg-indigo-950/30">
                <div className="text-center">
                  <div className="mb-2 text-4xl">🎨</div>
                  <p className="text-sm text-indigo-400">Your creation will appear here</p>
                </div>
              </div>
            )}
          </div>

          {/* Code view */}
          <AnimatePresence>
            {showCode && currentCode && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden rounded-2xl border border-indigo-500/20 bg-surface/60 backdrop-blur-sm"
              >
                <div className="flex items-center justify-between border-b border-indigo-500/10 px-4 py-3">
                  <h3 className="font-bold text-white">{'</>'} Generated Code</h3>
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    onClick={() => navigator.clipboard.writeText(currentCode)}
                    className="rounded-lg bg-indigo-900/50 px-3 py-1 text-xs text-indigo-300 hover:bg-indigo-800/50"
                  >
                    📋 Copy
                  </motion.button>
                </div>
                <pre className="max-h-60 overflow-auto p-4 text-xs text-indigo-200">
                  <code>{currentCode}</code>
                </pre>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
