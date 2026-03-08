'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { useState } from 'react';

const NAV_ITEMS = [
  { href: '/', label: 'Home', icon: '🏠' },
  { href: '/playground', label: 'Playground', icon: '🧪' },
  { href: '/challenges', label: 'Challenges', icon: '🏆' },
  { href: '/create', label: 'Create', icon: '🎮' },
  { href: '/remix', label: 'Remix', icon: '🔄' },
  { href: '/leaderboard', label: 'Ranks', icon: '📊' },
  { href: '/profile', label: 'Profile', icon: '🦊' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Desktop nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 hidden md:block">
        <div className="mx-auto max-w-7xl px-4 py-3">
          <div className="flex items-center justify-between rounded-2xl border border-indigo-500/20 bg-surface/80 px-6 py-3 backdrop-blur-xl">
            <Link href="/" className="flex items-center gap-2">
              <span className="text-2xl">⚡</span>
              <span className="bg-gradient-to-r from-neon-blue to-neon-purple bg-clip-text text-xl font-bold text-transparent">
                VibeCode
              </span>
            </Link>

            <div className="flex items-center gap-1">
              {NAV_ITEMS.map(item => {
                const isActive = pathname === item.href;
                return (
                  <Link key={item.href} href={item.href}>
                    <motion.div
                      className={`relative flex items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-medium transition-colors ${
                        isActive
                          ? 'text-white'
                          : 'text-indigo-300 hover:text-white'
                      }`}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {isActive && (
                        <motion.div
                          layoutId="navbar-active"
                          className="absolute inset-0 rounded-xl bg-indigo-600/50"
                          transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                        />
                      )}
                      <span className="relative z-10">{item.icon}</span>
                      <span className="relative z-10">{item.label}</span>
                    </motion.div>
                  </Link>
                );
              })}
            </div>

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1 rounded-lg bg-indigo-900/50 px-3 py-1.5 text-sm">
                <span>🔥</span>
                <span className="font-bold text-orange-400">4</span>
              </div>
              <div className="flex items-center gap-1 rounded-lg bg-indigo-900/50 px-3 py-1.5 text-sm">
                <span>⭐</span>
                <span className="font-bold text-yellow-400">1850 XP</span>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile nav */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 block md:hidden">
        <div className="border-t border-indigo-500/20 bg-surface/95 px-2 py-2 backdrop-blur-xl">
          <div className="flex items-center justify-around">
            {NAV_ITEMS.slice(0, 5).map(item => {
              const isActive = pathname === item.href;
              return (
                <Link key={item.href} href={item.href}>
                  <motion.div
                    className={`flex flex-col items-center gap-0.5 rounded-xl px-3 py-1.5 text-xs ${
                      isActive ? 'text-neon-blue' : 'text-indigo-400'
                    }`}
                    whileTap={{ scale: 0.9 }}
                  >
                    <span className="text-lg">{item.icon}</span>
                    <span>{item.label}</span>
                  </motion.div>
                </Link>
              );
            })}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="flex flex-col items-center gap-0.5 rounded-xl px-3 py-1.5 text-xs text-indigo-400"
            >
              <span className="text-lg">☰</span>
              <span>More</span>
            </button>
          </div>
        </div>

        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute bottom-full left-0 right-0 border-t border-indigo-500/20 bg-surface/95 p-4 backdrop-blur-xl"
          >
            {NAV_ITEMS.slice(5).map(item => (
              <Link key={item.href} href={item.href} onClick={() => setMobileOpen(false)}>
                <div className="flex items-center gap-3 rounded-xl px-4 py-3 text-indigo-200 hover:bg-indigo-900/50">
                  <span className="text-xl">{item.icon}</span>
                  <span className="font-medium">{item.label}</span>
                </div>
              </Link>
            ))}
          </motion.div>
        )}
      </nav>
    </>
  );
}
