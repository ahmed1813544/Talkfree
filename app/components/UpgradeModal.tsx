'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, Check, Zap, Lock } from 'lucide-react';
import { cn } from '@/lib/utils';

interface UpgradeModalProps {
  isOpen: boolean;
  onClose: () => void;
  trigger?: string;
}

export default function UpgradeModal({ isOpen, onClose, trigger }: UpgradeModalProps) {
  const features = [
    'Unlimited messages',
    'GPT-4o, Claude 3.5, Gemini',
    'File & image uploads',
    'Chat history sync',
    'Priority speed',
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[200] flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            className="relative w-full max-w-md mx-4 bg-dark-card border border-dark-border rounded-2xl p-8 shadow-2xl"
            style={{
              boxShadow: '0 0 60px rgba(108,71,255,0.2), 0 0 120px rgba(0,212,255,0.1)',
            }}
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-dark-muted hover:text-gray-900 dark:hover:text-white transition-colors"
            >
              <X size={20} />
            </button>

            <div className="flex items-center justify-center w-14 h-14 rounded-xl bg-brand-violet/20 mb-6">
              <Zap className="text-brand-violet" size={28} />
            </div>

            <h2 className="font-sora text-2xl font-bold text-gray-900 dark:text-white mb-2">
              {trigger === 'limit' ? "You've hit the limit" : 'Unlock Pro Features'}
            </h2>
            <p className="text-gray-600 dark:text-dark-muted text-sm mb-6">
              Upgrade to Pro for unlimited AI, top-tier models, and file uploads.
            </p>

            <div className="bg-dark-surface rounded-xl p-5 mb-6 border border-dark-border">
              <div className="flex items-baseline gap-2 mb-1">
                <span className="font-sora text-3xl font-bold text-gray-900 dark:text-white">$7</span>
                <span className="text-dark-muted text-sm">/month</span>
              </div>
              <p className="text-gray-600 dark:text-dark-muted text-xs">Cancel anytime. No hidden fees.</p>
            </div>

            <ul className="space-y-3 mb-8">
              {features.map((f, i) => (
                <motion.li
                  key={f}
                  className="flex items-center gap-3 text-sm text-gray-700 dark:text-gray-300"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + i * 0.05 }}
                >
                  <Check size={16} className="text-brand-cyan flex-shrink-0" />
                  {f}
                </motion.li>
              ))}
            </ul>

            <button
              className={cn(
                'w-full py-3.5 rounded-xl font-sora font-semibold text-white text-sm',
                'bg-gradient-to-r from-brand-violet to-brand-cyan',
                'hover:opacity-90 transition-opacity'
              )}
              onClick={() => alert('Stripe integration placeholder — connect your Stripe account')}
            >
              Upgrade Now
            </button>
            <button
              onClick={onClose}
              className="w-full mt-3 py-2.5 text-gray-600 dark:text-dark-muted text-sm hover:text-gray-900 dark:hover:text-white transition-colors"
            >
              Maybe later
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
