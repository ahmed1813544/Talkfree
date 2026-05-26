'use client';

import { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Copy, Check, Bot, User } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

interface ChatMessagesProps {
  messages: Message[];
  loading: boolean;
}

function CodeBlock({ code, lang }: { code: string; lang?: string }) {
  return (
    <div className="my-3 rounded-xl overflow-hidden border border-dark-border bg-[#F5F6FA] dark:bg-[#0D0D12]">
      {lang && (
        <div className="px-4 py-1.5 bg-dark-surface border-b border-dark-border">
          <span className="text-[11px] text-dark-muted font-mono uppercase">{lang}</span>
        </div>
      )}
      <pre className="p-4 overflow-x-auto text-sm font-mono leading-relaxed text-gray-700 dark:text-gray-300">
        <code>{code}</code>
      </pre>
    </div>
  );
}

function formatContent(content: string) {
  if (!content) return <span>&nbsp;</span>;

  // Simple markdown parsing for basic formatting
  const lines = content.split('\n');
  const elements: React.ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    // Code block start
    if (line.startsWith('```')) {
      const lang = line.slice(3).trim();
      let code = '';
      i++;
      while (i < lines.length && !lines[i].startsWith('```')) {
        code += lines[i] + '\n';
        i++;
      }
      i++; // skip closing ```
      elements.push(<CodeBlock key={i} code={code.trim()} lang={lang || undefined} />);
      continue;
    }

    // Inline code
    if (line.includes('`')) {
      const parts = line.split(/(`[^`]+`)/);
      const nodes = parts.map((part, idx) => {
        if (part.startsWith('`') && part.endsWith('`')) {
          return (
            <code
              key={idx}
              className="px-1.5 py-0.5 rounded bg-dark-surface text-brand-cyan font-mono text-sm"
            >
              {part.slice(1, -1)}
            </code>
          );
        }
        return <span key={idx}>{part}</span>;
      });
      elements.push(
        <p key={i} className="text-gray-700 dark:text-gray-300 leading-relaxed">
          {nodes}
        </p>
      );
      i++;
      continue;
    }

    // Bold
    if (line.includes('**')) {
      const parts = line.split(/(\*\*[^*]+\*\*)/);
      const nodes = parts.map((part, idx) => {
        if (part.startsWith('**') && part.endsWith('**')) {
          return <strong key={idx} className="text-gray-900 dark:text-white font-semibold">{part.slice(2, -2)}</strong>;
        }
        return <span key={idx}>{part}</span>;
      });
      elements.push(
        <p key={i} className="text-gray-700 dark:text-gray-300 leading-relaxed">
          {nodes}
        </p>
      );
      i++;
      continue;
    }

    // List item
    if (line.match(/^\s*[-*]\s/)) {
      elements.push(
        <li key={i} className="text-gray-700 dark:text-gray-300 leading-relaxed ml-4 list-disc marker:text-brand-violet">
          {line.replace(/^\s*[-*]\s/, '')}
        </li>
      );
      i++;
      continue;
    }

    // Normal paragraph
    if (line.trim()) {
      elements.push(
        <p key={i} className="text-gray-700 dark:text-gray-300 leading-relaxed">
          {line}
        </p>
      );
    }
    i++;
  }

  return <>{elements}</>;
}

function MessageBubble({ msg, index }: { msg: Message; index: number }) {
  const [copied, setCopied] = useState(false);
  const isUser = msg.role === 'user';

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(msg.content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* ignore */
    }
  };

  return (
    <motion.div
      className={cn('flex gap-3.5 mb-6', isUser ? 'flex-row-reverse' : 'flex-row')}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.03 }}
    >
      {/* Avatar */}
      <div
        className={cn(
          'w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-1',
          isUser
            ? 'bg-gradient-to-br from-brand-cyan to-brand-cyan-light'
            : 'bg-brand-violet/20 border border-brand-violet/30'
        )}
      >
        {isUser ? (
          <User size={14} className="text-dark-bg" />
        ) : (
          <Bot size={14} className="text-brand-violet" />
        )}
      </div>

      {/* Bubble */}
      <div className={cn('group relative max-w-[85%] lg:max-w-[75%]', isUser ? 'items-end' : 'items-start')}>
        <div
          className={cn(
            'rounded-2xl px-5 py-4',
            isUser
              ? 'bg-gradient-to-br from-brand-violet to-brand-violet-dark text-white'
              : 'bg-dark-card border border-dark-border text-gray-800 dark:text-gray-200'
          )}
        >
          <div className="space-y-1">{formatContent(msg.content)}</div>
        </div>

        {/* Copy button */}
        <button
          onClick={handleCopy}
          className={cn(
            'absolute -bottom-2 opacity-0 group-hover:opacity-100 transition-opacity',
            isUser ? 'left-0' : 'right-0',
            'bg-dark-surface border border-dark-border rounded-lg p-1.5 text-dark-muted hover:text-gray-900 dark:hover:text-white'
          )}
        >
          {copied ? <Check size={13} className="text-green-400" /> : <Copy size={13} />}
        </button>
      </div>
    </motion.div>
  );
}

export default function ChatMessages({ messages, loading }: ChatMessagesProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  return (
    <div className="flex-1 overflow-y-auto px-4 lg:px-8 py-6 space-y-2">
      {messages.map((msg, i) => (
        <MessageBubble key={i} msg={msg} index={i} />
      ))}

      {loading && messages[messages.length - 1]?.role === 'assistant' && messages[messages.length - 1]?.content === '' && (
        <motion.div
          className="flex gap-3.5 mb-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <div className="w-8 h-8 rounded-lg bg-brand-violet/20 border border-brand-violet/30 flex items-center justify-center flex-shrink-0 mt-1">
            <Bot size={14} className="text-brand-violet" />
          </div>
          <div className="bg-dark-card border border-dark-border rounded-2xl px-5 py-4">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-brand-violet animate-bounce" style={{ animationDelay: '0ms' }} />
              <span className="w-2 h-2 rounded-full bg-brand-violet animate-bounce" style={{ animationDelay: '150ms' }} />
              <span className="w-2 h-2 rounded-full bg-brand-violet animate-bounce" style={{ animationDelay: '300ms' }} />
            </div>
          </div>
        </motion.div>
      )}

      <div ref={bottomRef} />
    </div>
  );
}
