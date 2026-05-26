'use client';

import { motion } from 'framer-motion';
import { Check, Zap } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

export default function PricingCards() {
  return (
    <section className="py-24 bg-dark-bg relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-sora text-3xl md:text-4xl font-bold text-white mb-3">
            Simple pricing
          </h2>
          <p className="text-dark-muted">Start free. Upgrade when you need more.</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {/* Free */}
          <motion.div
            className="bg-dark-card border border-dark-border rounded-2xl p-8"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 rounded-xl bg-dark-surface border border-dark-border flex items-center justify-center">
                <Zap size={18} className="text-gray-400" />
              </div>
              <div>
                <h3 className="font-sora text-xl font-bold text-gray-900 dark:text-white">Free</h3>
                <p className="text-dark-muted text-sm">Forever</p>
              </div>
            </div>

            <ul className="space-y-3 mb-8">
              {['20 messages/day', 'GPT-3.5 & basic models', 'No login needed', 'No credit card'].map(f => (
                <li key={f} className="flex items-center gap-3 text-sm text-gray-700 dark:text-gray-300">
                  <Check size={16} className="text-brand-cyan flex-shrink-0" />
                  {f}
                </li>
              ))}
            </ul>

            <Link
              href="/chat"
              className={cn(
                'block w-full text-center py-3 rounded-xl font-medium text-sm',
                'bg-dark-surface border border-dark-border text-white',
                'hover:border-brand-violet/50 transition-all'
              )}
            >
              Start for Free
            </Link>
          </motion.div>

          {/* Pro */}
          <motion.div
            className="relative bg-dark-card border-2 border-brand-violet rounded-2xl p-8"
            style={{ boxShadow: '0 0 40px rgba(108,71,255,0.15)' }}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="absolute -top-3 left-6 px-3 py-0.5 rounded-full bg-brand-violet text-white text-[10px] font-bold uppercase tracking-wider">
              Most Popular
            </div>

            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 rounded-xl bg-brand-violet/20 border border-brand-violet/30 flex items-center justify-center">
                <Zap size={18} className="text-brand-violet" />
              </div>
              <div>
                <h3 className="font-sora text-xl font-bold text-gray-900 dark:text-white">Pro</h3>
                <p className="text-dark-muted text-sm">$7/month</p>
              </div>
            </div>

            <ul className="space-y-3 mb-8">
              {[
                'Unlimited messages',
                'GPT-4o, Claude, Gemini',
                'File & image uploads',
                'Chat history sync',
                'Priority speed',
              ].map(f => (
                <li key={f} className="flex items-center gap-3 text-sm text-gray-700 dark:text-gray-300">
                  <Check size={16} className="text-brand-cyan flex-shrink-0" />
                  {f}
                </li>
              ))}
            </ul>

            <button
              onClick={() => alert('Stripe integration placeholder')}
              className={cn(
                'block w-full text-center py-3 rounded-xl font-medium text-sm text-white',
                'bg-gradient-to-r from-brand-violet to-brand-cyan',
                'hover:opacity-90 transition-opacity'
              )}
            >
              Upgrade to Pro
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
