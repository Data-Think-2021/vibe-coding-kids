'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import ProjectCard from '@/components/ProjectCard';
import { SAMPLE_PROJECTS } from '@/lib/mock-data';
import { Project } from '@/lib/types';
import { useRouter } from 'next/navigation';

type SortBy = 'trending' | 'newest' | 'most-remixed';
type FilterType = 'all' | 'game' | 'app' | 'animation' | 'art';

export default function RemixPage() {
  const router = useRouter();
  const [sortBy, setSortBy] = useState<SortBy>('trending');
  const [filterType, setFilterType] = useState<FilterType>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = SAMPLE_PROJECTS
    .filter(p => filterType === 'all' || p.type === filterType)
    .filter(p =>
      searchQuery === '' ||
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()))
    )
    .sort((a, b) => {
      if (sortBy === 'trending') return b.likes - a.likes;
      if (sortBy === 'most-remixed') return b.remixes - a.remixes;
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });

  const handleRemix = (project: Project) => {
    const remixPrompt = `Remix of "${project.title}": ${project.prompt}. Make it different and cooler!`;
    router.push(`/playground?code=${encodeURIComponent(project.code)}`);
  };

  const TYPE_FILTERS: { value: FilterType; label: string }[] = [
    { value: 'all', label: '🎯 All' },
    { value: 'game', label: '🎮 Games' },
    { value: 'app', label: '📱 Apps' },
    { value: 'animation', label: '✨ Animations' },
    { value: 'art', label: '🎨 Art' },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-4">
      <div className="mb-6">
        <h1 className="text-3xl font-black text-white">🔄 Remix Lab</h1>
        <p className="text-indigo-400">Discover projects, remix them, and make them yours!</p>
      </div>

      {/* Search & filters */}
      <div className="mb-6 space-y-3">
        <div className="relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-indigo-500">🔍</span>
          <input
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search projects, tags..."
            className="w-full rounded-2xl border border-indigo-500/30 bg-surface/60 py-3 pl-12 pr-4 text-white placeholder-indigo-500 outline-none backdrop-blur-sm focus:border-indigo-400"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex gap-2 overflow-x-auto">
            {TYPE_FILTERS.map(f => (
              <motion.button
                key={f.value}
                whileTap={{ scale: 0.95 }}
                onClick={() => setFilterType(f.value)}
                className={`whitespace-nowrap rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                  filterType === f.value
                    ? 'bg-indigo-600 text-white'
                    : 'bg-surface/60 text-indigo-400 hover:text-white'
                }`}
              >
                {f.label}
              </motion.button>
            ))}
          </div>

          <div className="flex gap-2">
            {(['trending', 'newest', 'most-remixed'] as SortBy[]).map(s => (
              <button
                key={s}
                onClick={() => setSortBy(s)}
                className={`rounded-lg px-3 py-1 text-xs font-medium ${
                  sortBy === s ? 'bg-indigo-600 text-white' : 'text-indigo-400'
                }`}
              >
                {s === 'trending' ? '🔥' : s === 'newest' ? '🆕' : '🔄'}{' '}
                {s.charAt(0).toUpperCase() + s.slice(1).replace('-', ' ')}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results count */}
      <p className="mb-4 text-sm text-indigo-400">
        {filtered.length} project{filtered.length !== 1 ? 's' : ''} found
      </p>

      {/* Grid */}
      {filtered.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={i}
              onRemix={handleRemix}
            />
          ))}
        </div>
      ) : (
        <div className="py-16 text-center">
          <div className="mb-3 text-5xl">🔍</div>
          <h3 className="mb-2 text-xl font-bold text-white">No projects found</h3>
          <p className="text-indigo-400">Try a different search or filter!</p>
        </div>
      )}
    </div>
  );
}
