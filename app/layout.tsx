import type { Metadata } from 'next';
import { ThemeProvider } from 'next-themes';
import './globals.css';

const siteUrl = 'https://talkfree-tan.vercel.app';
const siteName = 'TalkFree.ai';
const title = 'TalkFree.ai - Free AI Chat, No Signup Required';
const description = 'Chat with AI for free. No signup, no login required. TalkFree.ai is your instant AI assistant.';

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    'AI chat',
    'free AI',
    'chatbot',
    'GPT',
    'Claude',
    'no signup',
    'no login',
    'TalkFree',
    'free AI chat',
    'online AI assistant',
    'AI chatbot free',
  ],
  authors: [{ name: siteName }],
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    title,
    description,
    url: siteUrl,
    siteName,
    type: 'website',
    locale: 'en_US',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: title,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'WebApplication',
              name: 'TalkFree.ai',
              url: 'https://talkfree-tan.vercel.app/',
              description: 'Free AI chat, no signup required',
              applicationCategory: 'AIApplication',
              operatingSystem: 'All',
              offers: {
                '@type': 'Offer',
                price: '0',
                priceCurrency: 'USD',
              },
            }),
          }}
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
