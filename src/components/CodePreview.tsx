'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

interface CodePreviewProps {
  code: string;
  className?: string;
}

export default function CodePreview({ code, className = '' }: CodePreviewProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!iframeRef.current || !code) return;

    setIsLoading(true);

    const html = `<!DOCTYPE html>
<html>
<head>
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { background: #0a0a23; overflow: hidden; }
  canvas, #game { width: 100%; height: 100%; }
</style>
</head>
<body>
<canvas id="game" width="450" height="400"></canvas>
<script>
try {
  ${code}
} catch(e) {
  const c = document.getElementById('game');
  if (c) {
    const ctx = c.getContext('2d');
    if (ctx) {
      ctx.fillStyle = '#1a1a2e';
      ctx.fillRect(0, 0, 450, 400);
      ctx.fillStyle = '#ff6b6b';
      ctx.font = '16px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Oops! Something went wrong 😅', 225, 190);
      ctx.fillStyle = '#a29bfe';
      ctx.font = '14px sans-serif';
      ctx.fillText('Try editing your prompt!', 225, 220);
    }
  }
}
</script>
</body>
</html>`;

    const blob = new Blob([html], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    iframeRef.current.src = url;

    const timer = setTimeout(() => setIsLoading(false), 500);

    return () => {
      URL.revokeObjectURL(url);
      clearTimeout(timer);
    };
  }, [code]);

  return (
    <div className={`relative overflow-hidden rounded-xl border-2 border-indigo-500/30 bg-[#0a0a23] ${className}`}>
      {isLoading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 z-10 flex items-center justify-center bg-surface"
        >
          <div className="flex flex-col items-center gap-2">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
              className="text-3xl"
            >
              ⚡
            </motion.div>
            <span className="text-sm text-indigo-400">Loading preview...</span>
          </div>
        </motion.div>
      )}
      <iframe
        ref={iframeRef}
        className="h-full w-full"
        sandbox="allow-scripts"
        title="Code Preview"
        style={{ minHeight: 400 }}
      />
    </div>
  );
}
