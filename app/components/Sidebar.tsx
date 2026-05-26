'use client';

import { motion } from 'framer-motion';
import { Plus, MessageSquare, Trash2, Zap, Sun, Moon } from 'lucide-react';
import { useTheme } from 'next-themes';
import { cn } from '@/lib/utils';
import type { ChatSession } from '@/lib/hooks';

interface SidebarProps {
  sessions: ChatSession[];
  activeId: string | null;
  onNewChat: () => void;
  onSwitch: (id: string) => void;
  onDelete: (id: string) => void;
  rateCount: number;
  isOpen: boolean;
  onClose: () => void;
  onUpgrade: () => void;
}

export default function Sidebar({
  sessions,
  activeId,
  onNewChat,
  onSwitch,
  onDelete,
  rateCount,
  isOpen,
  onClose,
  onUpgrade,
}: SidebarProps) {
  const { theme, setTheme } = useTheme();
  const remaining = 20 - rateCount;
  const percent = Math.min((rateCount / 20) * 100, 100);

  const sorted = [...sessions].sort((a, b) => b.updatedAt - a.updatedAt);

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}
      <aside
        className={cn(
          'fixed lg:static top-0 left-0 h-screen w-[280px] bg-dark-card border-r border-dark-border',
          'flex flex-col z-50 transition-transform duration-300',
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        )}
      >
        {/* Header */}
        <div className="p-4 border-b border-dark-border">
          <div className="flex items-center gap-2.5 mb-4">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-violet to-brand-cyan flex items-center justify-center">
              <Zap className="text-white" size={16} />
            </div>
            <span className="font-sora font-bold text-gray-900 dark:text-white text-lg tracking-tight">TalkFree.ai</span>
          </div>
          <button
            onClick={onNewChat}
            className={cn(
              'w-full flex items-center justify-center gap-2 py-2.5 rounded-xl',
              'bg-brand-violet hover:bg-brand-violet-dark text-white font-medium text-sm',
              'transition-colors'
            )}
          >
            <Plus size={16} />
            New Chat
          </button>
        </div>

        {/* Chat list */}
        <div className="flex-1 overflow-y-auto py-2">
          {sorted.map((session, i) => (
            <motion.div
              key={session.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.03, duration: 0.2 }}
              className={cn(
                'group relative flex items-center gap-3 px-4 py-3 cursor-pointer',
                'border-l-[3px] transition-all',
                session.id === activeId
                  ? 'border-brand-violet bg-brand-violet/10'
                  : 'border-transparent hover:bg-dark-surface'
              )}
              onClick={() => onSwitch(session.id)}
            >
              <MessageSquare
                size={16}
                className={cn(
                  'flex-shrink-0',
                  session.id === activeId ? 'text-brand-violet' : 'text-dark-muted'
                )}
              />
              <span
                className={cn(
                  'text-sm truncate flex-1',
                  session.id === activeId ? 'text-gray-900 dark:text-white' : 'text-gray-500 dark:text-gray-400'
                )}
              >
                {session.title}
              </span>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onDelete(session.id);
                }}
                className="opacity-0 group-hover:opacity-100 p-1 text-dark-muted hover:text-red-400 transition-all"
              >
                <Trash2 size={14} />
              </button>
            </motion.div>
          ))}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-dark-border space-y-3">
          {/* Rate limit */}
          <div className="bg-dark-surface rounded-xl p-3 border border-dark-border">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Zap size={14} className="text-brand-cyan" />
                <span className="text-xs text-gray-500 dark:text-gray-400">{rateCount}/20 free today</span>
              </div>
              <span className="text-xs text-brand-cyan font-medium">{remaining} left</span>
            </div>
            <div className="h-1.5 bg-dark-border rounded-full overflow-hidden">
              <div
                className={cn(
                  'h-full rounded-full transition-all duration-500',
                  percent >= 90 ? 'bg-red-500' : 'bg-brand-violet'
                )}
                style={{ width: `${percent}%` }}
              />
            </div>
          </div>

          {/* Upgrade CTA */}
          <button
            onClick={onUpgrade}
            className={cn(
              'w-full py-2.5 rounded-xl font-sora font-semibold text-sm text-white',
              'bg-gradient-to-r from-brand-violet to-brand-cyan',
              'animate-pulse-glow hover:opacity-90 transition-opacity'
            )}
          >
            Upgrade to Pro
          </button>

          {/* Bottom row */}
          <div className="flex items-center justify-between pt-1">
            <span className="text-[11px] text-dark-muted">v1.0.0</span>
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="p-1.5 text-dark-muted hover:text-gray-900 dark:hover:text-white transition-colors"
            >
              {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
