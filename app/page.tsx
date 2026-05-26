import HeroSection from './components/HeroSection';
import FeatureCards from './components/FeatureCards';
import PricingCards from './components/PricingCards';
import Link from 'next/link';

export default function Home() {
  return (
    <main className="bg-dark-bg min-h-screen">
      <HeroSection />
      <FeatureCards />
      <PricingCards />

      {/* Footer */}
      <footer className="border-t border-dark-border py-10">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-sora font-bold text-gray-900 dark:text-white text-lg">TalkFree.ai</span>
            <span  className="text-dark-muted text-sm">v1.0.0</span>
          </div>
          <div className="flex items-center gap-6 text-sm text-dark-muted">
            <Link href="/chat" className="hover:text-gray-900 dark:hover:text-white transition-colors">
              Chat
            </Link>
            <span className="hover:text-gray-900 dark:hover:text-white transition-colors cursor-pointer">Privacy</span>
            <span className="hover:text-gray-900 dark:hover:text-white transition-colors cursor-pointer">Terms</span>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gray-900 dark:hover:text-white transition-colors"
            >
              Twitter/X
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
