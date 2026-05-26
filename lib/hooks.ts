'use client';

import { useState, useEffect, useCallback } from 'react';

const RATE_KEY = 'talkfree_rate_limit';
const MAX_FREE_MESSAGES = 20;

interface RateLimitState {
  count: number;
  date: string;
}

function getToday(): string {
  return new Date().toISOString().split('T')[0];
}

function loadRateLimit(): RateLimitState {
  try {
    const raw = localStorage.getItem(RATE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as RateLimitState;
      if (parsed.date === getToday()) return parsed;
    }
  } catch { /* ignore */ }
  return { count: 0, date: getToday() };
}

function saveRateLimit(state: RateLimitState) {
  try {
    localStorage.setItem(RATE_KEY, JSON.stringify(state));
  } catch { /* ignore */ }
}

export function useRateLimit() {
  const [state, setState] = useState<RateLimitState>({ count: 0, date: getToday() });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setState(loadRateLimit());
    setMounted(true);
  }, []);

  const increment = useCallback(() => {
    const today = getToday();
    setState(prev => {
      const reset = prev.date !== today;
      const next = reset ? { count: 1, date: today } : { count: prev.count + 1, date: today };
      saveRateLimit(next);
      return next;
    });
  }, []);

  const remaining = MAX_FREE_MESSAGES - state.count;
  const isBlocked = state.count >= MAX_FREE_MESSAGES;
  const isWarning = state.count >= MAX_FREE_MESSAGES - 5 && !isBlocked;

  return { count: state.count, remaining, isBlocked, isWarning, increment, mounted };
}

export interface ChatSession {
  id: string;
  title: string;
  messages: { role: 'user' | 'assistant'; content: string }[];
  updatedAt: number;
  model?: string;
}

const SESSIONS_KEY = 'talkfree_sessions';
const ACTIVE_KEY = 'talkfree_active_id';
const MAX_STORAGE_BYTES = 4_000_000;

function generateId(): string {
  return crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).slice(2);
}

function createSession(): ChatSession {
  return {
    id: generateId(),
    title: 'New Chat',
    messages: [{ role: 'assistant', content: "Hello! I'm ready to chat. How can I help you today?" }],
    updatedAt: Date.now(),
  };
}

function estimateSize(sessions: ChatSession[]): number {
  try {
    return new Blob([JSON.stringify(sessions)]).size;
  } catch {
    return Infinity;
  }
}

function trimSessions(sessions: ChatSession[]): ChatSession[] {
  let current = [...sessions];
  while (estimateSize(current) > MAX_STORAGE_BYTES && current.length > 1) {
    current.sort((a, b) => a.updatedAt - b.updatedAt);
    current.shift();
  }
  if (estimateSize(current) > MAX_STORAGE_BYTES) {
    current = current.map(s => ({ ...s, messages: s.messages.slice(-10) }));
  }
  return current;
}

function loadSessions(): ChatSession[] | null {
  try {
    const raw = localStorage.getItem(SESSIONS_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function loadActiveId(): string | null {
  try {
    return localStorage.getItem(ACTIVE_KEY);
  } catch {
    return null;
  }
}

export function useChat() {
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const saved = loadSessions();
    const savedActive = loadActiveId();
    if (saved && saved.length > 0) {
      setSessions(saved);
      setActiveId(savedActive && saved.find(s => s.id === savedActive) ? savedActive : saved[0].id);
    } else {
      const first = createSession();
      setSessions([first]);
      setActiveId(first.id);
    }
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    try {
      const trimmed = trimSessions(sessions);
      localStorage.setItem(SESSIONS_KEY, JSON.stringify(trimmed));
      if (activeId) localStorage.setItem(ACTIVE_KEY, activeId);
      if (!trimmed.find(s => s.id === activeId) && trimmed.length > 0) {
        setActiveId(trimmed[0].id);
      }
    } catch (err) {
      console.error('Failed to save sessions:', err);
      setError('Storage full — old chats may be trimmed.');
    }
  }, [sessions, activeId, mounted]);

  const activeSession = sessions.find(s => s.id === activeId);

  const updateSession = useCallback((id: string, updater: (s: ChatSession) => ChatSession) => {
    setSessions(prev => prev.map(s => (s.id === id ? updater(s) : s)));
  }, []);

  const makeTitle = (text: string): string => {
    const t = text.trim().replace(/\s+/g, ' ');
    return t.length > 28 ? t.slice(0, 28) + '...' : t;
  };

  const sendMessage = useCallback(
    async (text: string, incrementRate: () => void) => {
      if (!text.trim() || loading || !activeId) return;

      setError(null);
      const userMsg = { role: 'user' as const, content: text.trim() };

      updateSession(activeId, s => {
        const msgs = [...s.messages, userMsg];
        return {
          ...s,
          messages: msgs,
          title: s.title === 'New Chat' ? makeTitle(text) : s.title,
          updatedAt: Date.now(),
        };
      });

      incrementRate();
      setLoading(true);

      const currentMessages = activeSession ? [...activeSession.messages, userMsg] : [userMsg];

      updateSession(activeId, s => ({
        ...s,
        messages: [...s.messages, { role: 'assistant' as const, content: '' }],
        updatedAt: Date.now(),
      }));

      try {
        const res = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ messages: currentMessages }),
        });

        if (!res.ok) {
          const errData = await res.json().catch(() => ({ error: 'Unknown error' }));
          throw new Error(errData.error || `HTTP ${res.status}`);
        }

        const reader = res.body!.getReader();
        const decoder = new TextDecoder();
        let assistantText = '';

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          assistantText += decoder.decode(value, { stream: true });
          updateSession(activeId, s => {
            const msgs = [...s.messages];
            msgs[msgs.length - 1] = { role: 'assistant', content: assistantText };
            return { ...s, messages: msgs, updatedAt: Date.now() };
          });
        }
      } catch (err: any) {
        setError(err.message);
        updateSession(activeId, s => {
          const msgs = [...s.messages];
          msgs[msgs.length - 1] = { role: 'assistant', content: 'Error: ' + err.message };
          return { ...s, messages: msgs, updatedAt: Date.now() };
        });
      }

      setLoading(false);
    },
    [activeId, loading, activeSession, updateSession]
  );

  const newChat = useCallback(() => {
    const session = createSession();
    setSessions(prev => [session, ...prev]);
    setActiveId(session.id);
    setError(null);
  }, []);

  const switchSession = useCallback((id: string) => {
    setActiveId(id);
    setError(null);
  }, []);

  const deleteSession = useCallback(
    (id: string) => {
      setSessions(prev => {
        const filtered = prev.filter(s => s.id !== id);
        if (filtered.length === 0) {
          const fresh = createSession();
          setActiveId(fresh.id);
          return [fresh];
        }
        if (activeId === id && filtered.length > 0) {
          setActiveId(filtered[0].id);
        }
        return filtered;
      });
    },
    [activeId]
  );

  return {
    sessions,
    activeId,
    activeSession,
    loading,
    error,
    mounted,
    sendMessage,
    newChat,
    switchSession,
    deleteSession,
    setError,
  };
}
