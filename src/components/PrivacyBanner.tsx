'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

/**
 * Privacy Notice Banner
 * Shows on first visit to inform users about camera usage and privacy
 */
export default function PrivacyBanner() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    // Check if user has already seen the banner
    const hasSeenBanner = localStorage.getItem('privacy_banner_seen')
    if (!hasSeenBanner) {
      setIsVisible(true)
    }
  }, [])

  const handleAccept = () => {
    localStorage.setItem('privacy_banner_seen', 'true')
    setIsVisible(false)
  }

  if (!isVisible) return null

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-4 bg-gradient-to-r from-purple-900 to-blue-900 border-t-2 border-purple-500 shadow-2xl">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
          {/* Icon */}
          <div className="flex-shrink-0">
            <div className="bg-green-500/20 p-3 rounded-full">
              <svg className="w-8 h-8 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
          </div>

          {/* Content */}
          <div className="flex-grow">
            <h3 className="text-lg font-bold text-white mb-2">🔒 Privacy First: Your Data Stays on Your Device</h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              StudyBuddy uses your webcam for real-time focus tracking, but <strong>all processing happens locally in your browser</strong>. 
              Your video is never recorded, uploaded, or shared. Only numerical focus scores are saved to your browser's storage.
            </p>
            <div className="flex flex-wrap gap-4 mt-3 text-sm">
              <Link href="/how-to-use" className="text-purple-300 hover:text-purple-200 underline">
                How to Use
              </Link>
              <Link href="/privacy" className="text-purple-300 hover:text-purple-200 underline">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-purple-300 hover:text-purple-200 underline">
                Terms of Service
              </Link>
            </div>
          </div>

          {/* Action Button */}
          <div className="flex-shrink-0">
            <button
              onClick={handleAccept}
              className="px-6 py-3 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-lg transition-colors whitespace-nowrap"
            >
              I Understand
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
