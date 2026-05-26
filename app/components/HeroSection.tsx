'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Zap } from 'lucide-react';
import Link from 'next/link';

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated gradient mesh background */}
      <div className="absolute inset-0 bg-dark-bg">
        <div
          className="absolute inset-0 opacity-40"
          style={{
            background:
              'radial-gradient(ellipse at 20% 30%, rgba(108,71,255,0.25) 0%, transparent 50%), radial-gradient(ellipse at 80% 70%, rgba(0,212,255,0.2) 0%, transparent 50%), radial-gradient(ellipse at 50% 50%, rgba(108,71,255,0.1) 0%, transparent 60%)',
            animation: 'gradientShift 12s ease infinite',
            backgroundSize: '200% 200%',
          }}
        />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+CjxyZWN0IHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgZmlsbD0idHJhbnNwYXJlbnQiLz4KPGNpcmNsZSBjeD0iMjAiIGN5PSIyMCIgcj0iMSIgZmlsbD0icmdiYSgyNTUsMjU1LDI1NSwwLjAzKSIvPgo8L3N2Zz4=')] opacity-30" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-violet/10 border border-brand-violet/20 mb-8">
            <Zap size={14} className="text-brand-violet" />
            <span className="text-sm text-brand-violet font-medium dark:text-brand-violet-light">
              Powerful AI. No login. No limits.
            </span>
          </div>
        </motion.div>

        <motion.h1
          className="font-sora text-5xl md:text-7xl font-bold text-gray-900 dark:text-white leading-tight tracking-tight mb-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          Chat with AI.
          <br />
          <span className="bg-gradient-to-r from-brand-violet via-brand-violet-light to-brand-cyan bg-clip-text text-transparent">
            Free. Instant.
          </span>
          <br />
          No signup.
        </motion.h1>

        <motion.p
          className="text-lg md:text-xl text-dark-muted mb-4 max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          20 free messages per day. No credit card. No account needed.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <Link
            href="/chat"
            className="group flex items-center gap-2 px-8 py-4 rounded-2xl bg-brand-violet text-white font-sora font-semibold text-lg hover:bg-brand-violet-dark transition-all"
          >
            Start Chatting Free
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>

        <motion.p
          className="mt-6 text-sm text-dark-muted"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          Want unlimited?{' '}
          <Link href="/chat" className="text-brand-violet hover:underline">
            Go Pro for $7/month
          </Link>
        </motion.p>
      </div>
    </section>
  );
}
