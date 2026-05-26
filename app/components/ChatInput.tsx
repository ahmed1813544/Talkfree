'use client';

import { useRef, useState } from 'react';
import { Send, Paperclip, Globe, Lock } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ChatInputProps {
  onSend: (text: string) => void;
  disabled?: boolean;
  rateCount: number;
  isBlocked: boolean;
  onUpgrade: () => void;
}

export default function ChatInput({ onSend, disabled, rateCount, isBlocked, onUpgrade }: ChatInputProps) {
  const [text, setText] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSend = () => {
    if (!text.trim() || disabled) return;
    onSend(text);
    setText('');
    if (textareaRef.current) textareaRef.current.style.height = 'auto';
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleInput = () => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = Math.min(el.scrollHeight, 160) + 'px';
  };

  if (isBlocked) {
    return (
      <div className="border-t border-dark-border bg-dark-bg px-4 lg:px-8 py-4">
        <div className="max-w-3xl mx-auto">
          <div className="bg-brand-violet/10 border border-brand-violet/30 rounded-2xl p-4 flex items-center justify-between">
            <p className="text-sm text-gray-700 dark:text-gray-300">
              You've used all 20 free messages today.
            </p>
            <button
              onClick={onUpgrade}
              className="px-4 py-2 rounded-xl bg-brand-violet text-white text-sm font-medium hover:bg-brand-violet-dark transition-colors"
            >
              Upgrade to Pro
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="border-t border-dark-border bg-dark-bg px-4 lg:px-8 py-4">
      <div className="max-w-3xl mx-auto">
        <div className="relative bg-dark-card border border-dark-border rounded-2xl focus-within:border-brand-violet/50 transition-colors">
          <textarea
            ref={textareaRef}
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={handleKeyDown}
            onInput={handleInput}
            disabled={disabled}
            placeholder="Message TalkFree.ai..."
            rows={1}
            className={cn(
              'w-full bg-transparent text-gray-800 dark:text-gray-200 placeholder-dark-muted text-sm px-5 pt-4 pb-12 resize-none outline-none',
              'max-h-40'
            )}
          />

          {/* Bottom toolbar */}
          <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <button
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-dark-muted hover:text-gray-900 dark:hover:text-white hover:bg-dark-surface transition-all text-xs"
                onClick={() => alert('File uploads are a Pro feature')}
              >
                <Paperclip size={14} />
                <Lock size={10} className="text-brand-cyan" />
              </button>
              <button
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-dark-muted hover:text-gray-900 dark:hover:text-white hover:bg-dark-surface transition-all text-xs"
              >
                <Globe size={14} />
              </button>
            </div>

            <button
              onClick={handleSend}
              disabled={!text.trim() || disabled}
              className={cn(
                'w-9 h-9 rounded-xl flex items-center justify-center transition-all',
                text.trim() && !disabled
                  ? 'bg-brand-violet text-white hover:bg-brand-violet-dark'
                  : 'bg-dark-surface text-dark-muted cursor-not-allowed'
              )}
            >
              <Send size={15} />
            </button>
          </div>
        </div>

        <p className="text-center text-[11px] text-dark-muted mt-2">
          Free: {rateCount}/20 messages used today ·{' '}
          <button onClick={onUpgrade} className="text-brand-violet hover:underline">
            Upgrade for unlimited
          </button>
        </p>
      </div>
    </div>
  );
}
