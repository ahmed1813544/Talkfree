import type { Metadata } from 'next';
import { ThemeProvider } from 'next-themes';
import './globals.css';

export const metadata: Metadata = {
  title: 'TalkFree.ai — Chat with AI. Free. No signup.',
  description:
    'TalkFree.ai is a free AI chat platform. 20 messages per day, no login required. Upgrade to Pro for unlimited messages and top-tier models.',
  keywords: ['AI chat', 'free AI', 'chatbot', 'GPT', 'Claude', 'no signup', 'TalkFree'],
  authors: [{ name: 'TalkFree.ai' }],
  openGraph: {
    title: 'TalkFree.ai — Chat with AI. Free. No signup.',
    description: 'Free AI chat. No login. No credit card. 20 messages/day.',
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TalkFree.ai',
    description: 'Chat with AI for free. No signup required.',
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Sora:wght@400;500;600;700;800&family=Inter:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
