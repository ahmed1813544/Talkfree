'use client';

import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, Share2 } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import ChatMessages from '../components/ChatMessages';
import ChatInput from '../components/ChatInput';
import ModelSelector from '../components/ModelSelector';
import UpgradeModal from '../components/UpgradeModal';
import { useRateLimit, useChat } from '@/lib/hooks';
import { cn } from '@/lib/utils';

export default function ChatPage() {
  const { sessions, activeId, activeSession, loading, error, mounted, sendMessage, newChat, switchSession, deleteSession, setError } = useChat();
  const { count: rateCount, remaining, isBlocked, isWarning, increment, mounted: rateMounted } = useRateLimit();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [upgradeOpen, setUpgradeOpen] = useState(false);
  const [upgradeTrigger, setUpgradeTrigger] = useState<string>('limit');
  const [model, setModel] = useState('gpt-3.5');

  const messages = activeSession?.messages || [];

  const handleSend = useCallback(
    (text: string) => {
      if (isBlocked) {
        setUpgradeTrigger('limit');
        setUpgradeOpen(true);
        return;
      }
      sendMessage(text, increment);
    },
    [isBlocked, sendMessage, increment]
  );

  const handleUpgrade = useCallback((trigger = 'cta') => {
    setUpgradeTrigger(trigger);
    setUpgradeOpen(true);
  }, []);

  const handleModelChange = useCallback(
    (id: string) => {
      setModel(id);
    },
    []
  );

  if (!mounted || !rateMounted) {
    return (
      <div className="h-screen bg-dark-bg flex items-center justify-center">
        <div className="w-8 h-8 rounded-full border-2 border-brand-violet border-t-transparent animate-spin" />
      </div>
    );
  }

  return (
    <div className="h-screen bg-dark-bg flex overflow-hidden">
      <Sidebar
        sessions={sessions}
        activeId={activeId}
        onNewChat={newChat}
        onSwitch={switchSession}
        onDelete={deleteSession}
        rateCount={rateCount}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        onUpgrade={() => handleUpgrade('cta')}
      />

      {/* Main chat area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <div className="h-16 border-b border-dark-border flex items-center justify-between px-4 lg:px-6 flex-shrink-0">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-lg hover:bg-dark-surface text-dark-muted hover:text-gray-900 dark:hover:text-white transition-colors"
            >
              <Menu size={20} />
            </button>
            <h1 className="font-sora font-semibold text-gray-900 dark:text-white text-sm truncate max-w-[180px] md:max-w-xs">
              {activeSession?.title || 'New Chat'}
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <ModelSelector
              value={model}
              onChange={handleModelChange}
              onUpgrade={() => handleUpgrade('model')}
            />
            <button
              className="p-2 rounded-lg hover:bg-dark-surface text-dark-muted hover:text-gray-900 dark:hover:text-white transition-colors"
              onClick={() => {
                const url = window.location.href;
                navigator.clipboard.writeText(url);
                alert('Chat link copied to clipboard');
              }}
            >
              <Share2 size={18} />
            </button>
          </div>
        </div>

        {/* Rate warning */}
        <AnimatePresence>
          {isWarning && (
            <motion.div
              className={cn(
                'px-4 py-2 text-center text-xs border-b border-dark-border',
                'bg-brand-violet/10 text-brand-violet'
              )}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
            >
              {remaining === 0
                ? "You've reached your daily limit. Upgrade to Pro for unlimited."
                : `⚠️ ${remaining} free message${remaining > 1 ? 's' : ''} left today`}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Error */}
        {error && (
          <div className="px-4 py-2 bg-red-500/10 border-b border-red-500/20 text-red-400 text-xs text-center">
            {error}
            <button
              onClick={() => setError(null)}
              className="ml-2 underline hover:text-red-300"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Messages */}
        <ChatMessages messages={messages} loading={loading} />

        {/* Input */}
        <ChatInput
          onSend={handleSend}
          disabled={loading}
          rateCount={rateCount}
          isBlocked={isBlocked}
          onUpgrade={() => handleUpgrade('input')}
        />
      </div>

      <UpgradeModal
        isOpen={upgradeOpen}
        onClose={() => setUpgradeOpen(false)}
        trigger={upgradeTrigger}
      />
    </div>
  );
}
