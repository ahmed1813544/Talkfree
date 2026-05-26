'use client';

import { motion } from 'framer-motion';
import { Zap, Lock, Brain } from 'lucide-react';

const features = [
  {
    icon: Zap,
    title: 'Instant responses',
    desc: 'Lightning-fast replies powered by cutting-edge AI infrastructure.',
  },
  {
    icon: Lock,
    title: 'No login required',
    desc: 'Jump straight in. No accounts, no passwords, no friction.',
  },
  {
    icon: Brain,
    title: 'Top AI models',
    desc: 'GPT, Claude, Llama, Gemini — all in one place.',
  },
];

export default function FeatureCards() {
  return (
    <section className="py-24 bg-dark-bg relative">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              className="bg-dark-card border border-dark-border rounded-2xl p-8 hover:border-brand-violet/30 transition-all group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <div className="w-12 h-12 rounded-xl bg-brand-violet/10 border border-brand-violet/20 flex items-center justify-center mb-5 group-hover:bg-brand-violet/20 transition-colors">
                <f.icon className="text-brand-violet" size={22} />
              </div>
              <h3 className="font-sora text-lg font-semibold text-gray-900 dark:text-white mb-2">{f.title}</h3>
              <p className="text-dark-muted text-sm leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
