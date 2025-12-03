'use client'

import Link from 'next/link'

/**
 * Header Component
 * 
 * Navigation header for the StudyBuddy application
 * Provides branding and navigation links
 */
export default function Header() {
  return (
    <header className="border-b border-slate-600/50 bg-slate-800/50 backdrop-blur-sm">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <div className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              StudyBuddy
            </div>
            <div className="text-sm text-gray-400">AI Focus Tracker</div>
          </Link>
          
          <nav className="flex items-center space-x-6">
            <Link 
              href="/" 
              className="text-gray-300 hover:text-white transition-colors"
            >
              Dashboard
            </Link>
            <Link 
              href="/analytics" 
              className="text-gray-300 hover:text-white transition-colors"
            >
              Analytics
            </Link>
            <Link 
              href="/how-to-use" 
              className="text-gray-300 hover:text-white transition-colors"
            >
              How to Use
            </Link>
          </nav>
        </div>
      </div>
    </header>
  )
}
