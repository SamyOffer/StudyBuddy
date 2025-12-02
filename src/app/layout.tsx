import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { MediaPipeProvider } from '@/components/MediaPipeProvider'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'StudyBuddy - AI Focus Tracker',
  description: 'AI-powered focus tracking to enhance your study sessions',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className} suppressHydrationWarning={true}>
        <MediaPipeProvider>
          <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800">
            {children}
          </div>
        </MediaPipeProvider>
      </body>
    </html>
  )
}
