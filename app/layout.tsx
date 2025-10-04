import type { Metadata } from 'next'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import { AdSenseScript } from '@/components/ui/AdSlot'
import { ThemeProvider } from '../components/contexts/ThemeContext'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL('https://aiprompjournal.com'),
  title: {
    default: 'AI Prompt Journal - Master AI Tools & Prompts',
    template: '%s | AI Prompt Journal'
  },
  description: 'Your ultimate resource for AI prompts, tools, and tutorials. Master ChatGPT, Claude, and other AI tools to boost your productivity and creativity.',
  keywords: ['AI prompts', 'ChatGPT', 'Claude', 'AI tools', 'prompt engineering', 'artificial intelligence'],
  authors: [{ name: 'AI Prompt Journal' }],
  creator: 'AI Prompt Journal',
  publisher: 'AI Prompt Journal',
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
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://aipromptjournal.com',
    siteName: 'AI Prompt Journal',
    title: 'AI Prompt Journal - Master AI Tools & Prompts',
    description: 'Your ultimate resource for AI prompts, tools, and tutorials. Master ChatGPT, Claude, and other AI tools to boost your productivity and creativity.',
    images: [
      {
        url: '/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'AI Prompt Journal',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI Prompt Journal - Master AI Tools & Prompts',
    description: 'Your ultimate resource for AI prompts, tools, and tutorials. Master ChatGPT, Claude, and other AI tools to boost your productivity and creativity.',
    images: ['/images/og-image.jpg'],
  },
  verification: {
    google: 'your-google-verification-code',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <AdSenseScript />
      </head>
      <body className="min-h-screen bg-dark-bg text-white antialiased" suppressHydrationWarning>
        <ThemeProvider>
          <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-1">
              {children}
            </main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}