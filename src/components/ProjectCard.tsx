'use client';

import { motion } from 'framer-motion';
import { Project } from '@/lib/types';
import Link from 'next/link';

interface ProjectCardProps {
  project: Project;
  index?: number;
  onRemix?: (project: Project) => void;
}

export default function ProjectCard({ project, index = 0, onRemix }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="card-hover group rounded-2xl border border-indigo-500/20 bg-surface/80 p-4 backdrop-blur-sm"
    >
      <div className="mb-3 flex aspect-video items-center justify-center rounded-xl bg-indigo-950/50 text-6xl">
        {project.thumbnail}
      </div>

      <h3 className="mb-1 text-lg font-bold text-white">{project.title}</h3>
      <p className="mb-3 line-clamp-2 text-sm text-indigo-300">{project.description}</p>

      <div className="mb-3 flex flex-wrap gap-1">
        {project.tags.map(tag => (
          <span
            key={tag}
            className="rounded-full bg-indigo-900/50 px-2 py-0.5 text-xs text-indigo-300"
          >
            #{tag}
          </span>
        ))}
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-lg">{project.authorAvatar}</span>
          <span className="text-sm text-indigo-300">{project.authorName}</span>
        </div>

        <div className="flex items-center gap-3 text-sm text-indigo-400">
          <span className="flex items-center gap-1">
            <span>💖</span> {project.likes}
          </span>
          <span className="flex items-center gap-1">
            <span>🔄</span> {project.remixes}
          </span>
        </div>
      </div>

      <div className="mt-3 flex gap-2">
        <Link href={`/playground?code=${encodeURIComponent(project.code)}`} className="flex-1">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full rounded-xl bg-indigo-600 px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-indigo-500"
          >
            ▶ Play
          </motion.button>
        </Link>
        {onRemix && (
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onRemix(project)}
            className="rounded-xl border border-indigo-500/30 px-4 py-2 text-sm font-bold text-indigo-300 transition-colors hover:bg-indigo-900/50"
          >
            🔄 Remix
          </motion.button>
        )}
      </div>
    </motion.div>
  );
}
