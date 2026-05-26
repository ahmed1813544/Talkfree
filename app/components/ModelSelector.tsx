'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Lock } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Model {
  id: string;
  name: string;
  tier: 'free' | 'pro';
}

const MODELS: Model[] = [
  { id: 'gpt-3.5', name: 'GPT-3.5', tier: 'free' },
  { id: 'llama-3', name: 'Llama 3', tier: 'free' },
  { id: 'gpt-4o', name: 'GPT-4o', tier: 'pro' },
  { id: 'claude-3.5', name: 'Claude 3.5', tier: 'pro' },
  { id: 'gemini-1.5', name: 'Gemini 1.5', tier: 'pro' },
];

interface ModelSelectorProps {
  value: string;
  onChange: (id: string) => void;
  onUpgrade: () => void;
}

export default function ModelSelector({ value, onChange, onUpgrade }: ModelSelectorProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const selected = MODELS.find(m => m.id === value) || MODELS[0];

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen(!open)}
        className={cn(
          'flex items-center gap-2 px-3 py-2 rounded-xl text-sm',
          'bg-dark-card border border-dark-border text-gray-700 dark:text-gray-300',
          'hover:border-brand-violet/50 transition-all'
        )}
      >
        <span className="font-medium">{selected.name}</span>
        <ChevronDown size={14} className={cn('transition-transform', open && 'rotate-180')} />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            className="absolute right-0 top-full mt-2 w-52 bg-dark-card border border-dark-border rounded-xl overflow-hidden shadow-2xl z-50"
            initial={{ opacity: 0, y: -6, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.96 }}
            transition={{ duration: 0.15 }}
          >
            {/* Free models */}
            <div className="px-3 py-2 text-[10px] text-dark-muted uppercase tracking-wider font-medium">
              Free
            </div>
            {MODELS.filter(m => m.tier === 'free').map(m => (
              <button
                key={m.id}
                onClick={() => { onChange(m.id); setOpen(false); }}
                className={cn(
                  'w-full flex items-center gap-2 px-3 py-2.5 text-sm text-left transition-colors',
                  m.id === value
                    ? 'bg-brand-violet/15 text-brand-violet'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-dark-surface'
                )}
              >
                {m.name}
              </button>
            ))}

            {/* Pro models */}
            <div className="px-3 py-2 text-[10px] text-brand-violet uppercase tracking-wider font-medium border-t border-dark-border">
              Pro
            </div>
            {MODELS.filter(m => m.tier === 'pro').map(m => (
              <button
                key={m.id}
                onClick={() => { onUpgrade(); setOpen(false); }}
                className="w-full flex items-center justify-between px-3 py-2.5 text-sm text-left text-gray-500 dark:text-gray-400 hover:bg-dark-surface transition-colors"
              >
                <span>{m.name}</span>
                <Lock size={12} className="text-brand-cyan" />
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
