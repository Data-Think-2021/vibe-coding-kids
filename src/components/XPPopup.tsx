'use client';

import { motion, AnimatePresence } from 'framer-motion';

interface XPPopupProps {
  amount: number;
  show: boolean;
  onComplete?: () => void;
}

export default function XPPopup({ amount, show, onComplete }: XPPopupProps) {
  return (
    <AnimatePresence onExitComplete={onComplete}>
      {show && (
        <motion.div
          initial={{ opacity: 0, y: 0, scale: 0.5 }}
          animate={{ opacity: 1, y: -60, scale: 1.2 }}
          exit={{ opacity: 0, y: -100, scale: 0.8 }}
          transition={{ duration: 0.8 }}
          className="pointer-events-none fixed left-1/2 top-1/2 z-50 -translate-x-1/2 -translate-y-1/2"
        >
          <div className="rounded-2xl bg-gradient-to-r from-yellow-400 to-orange-500 px-6 py-3 text-center shadow-2xl">
            <div className="text-2xl font-black text-white">+{amount} XP</div>
            <div className="text-sm text-yellow-100">Nice work! ⭐</div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
