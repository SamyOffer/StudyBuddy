import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { MediaPipeProvider } from '@/components/MediaPipeProvider'
import { ErrorBoundary } from '@/components/ErrorBoundary'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'StudyBuddy - AI Focus Tracker',
  description: 'Privacy-first AI focus tracking for better study sessions. 100% local processing, no data upload.',
  keywords: 'focus tracker, study app, pomodoro timer, AI productivity, webcam tracking, privacy-first',
  authors: [{ name: 'StudyBuddy' }],
  openGraph: {
    title: 'StudyBuddy - AI Focus Tracker',
    description: 'Privacy-first AI focus tracking for better study sessions',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className} suppressHydrationWarning={true}>
        <ErrorBoundary>
          <MediaPipeProvider>
            <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800">
              {children}
            </div>
          </MediaPipeProvider>
        </ErrorBoundary>
      </body>
    </html>
  )
}
