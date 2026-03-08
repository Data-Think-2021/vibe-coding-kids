'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';

interface CodeBuddyProps {
  message?: string;
  mood?: 'happy' | 'thinking' | 'celebrating' | 'hint' | 'idle';
  size?: 'sm' | 'md' | 'lg';
  onClick?: () => void;
}

const IDLE_MESSAGES = [
  'Click me for a tip! 💡',
  'Need help? I\'m here! 🙋',
  'Try something new today! ✨',
  'You\'re doing great! 🌟',
  'Let\'s build something cool! 🚀',
];

const MOOD_FACES: Record<string, string> = {
  happy: '😊',
  thinking: '🤔',
  celebrating: '🎉',
  hint: '💡',
  idle: '🤖',
};

const SIZE_CLASSES = {
  sm: 'w-12 h-12 text-2xl',
  md: 'w-16 h-16 text-3xl',
  lg: 'w-20 h-20 text-4xl',
};

export default function CodeBuddy({ message, mood = 'idle', size = 'md', onClick }: CodeBuddyProps) {
  const [showBubble, setShowBubble] = useState(false);
  const [currentMessage, setCurrentMessage] = useState(message || '');
  const [currentMood, setCurrentMood] = useState(mood);

  useEffect(() => {
    if (message) {
      setCurrentMessage(message);
      setShowBubble(true);
    }
  }, [message]);

  useEffect(() => {
    setCurrentMood(mood);
  }, [mood]);

  const handleClick = () => {
    if (onClick) {
      onClick();
      return;
    }
    const randomMsg = IDLE_MESSAGES[Math.floor(Math.random() * IDLE_MESSAGES.length)];
    setCurrentMessage(randomMsg);
    setShowBubble(true);
    setCurrentMood('happy');
    setTimeout(() => {
      setShowBubble(false);
      setCurrentMood('idle');
    }, 3000);
  };

  return (
    <div className="relative inline-flex flex-col items-center">
      <AnimatePresence>
        {showBubble && currentMessage && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 5, scale: 0.8 }}
            className="absolute -top-16 left-1/2 z-10 w-48 -translate-x-1/2 rounded-xl border border-indigo-500/30 bg-indigo-900/90 px-3 py-2 text-center text-xs text-white backdrop-blur-sm"
          >
            {currentMessage}
            <div className="absolute -bottom-1 left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 border-b border-r border-indigo-500/30 bg-indigo-900/90" />
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={handleClick}
        className={`${SIZE_CLASSES[size]} flex items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 shadow-lg`}
        whileHover={{ scale: 1.15, rotate: [0, -5, 5, 0] }}
        whileTap={{ scale: 0.9 }}
        animate={currentMood === 'celebrating' ? {
          scale: [1, 1.2, 1],
          rotate: [0, -10, 10, -10, 0],
        } : {
          y: [0, -3, 0],
        }}
        transition={currentMood === 'celebrating'
          ? { duration: 0.6, repeat: 2 }
          : { duration: 2, repeat: Infinity, ease: 'easeInOut' }
        }
      >
        {MOOD_FACES[currentMood]}
      </motion.button>

      <span className="mt-1 text-[10px] font-bold text-indigo-400">CodeBuddy</span>
    </div>
  );
}
