'use client'

import { useState, useEffect } from 'react'

/**
 * Browser Compatibility Check
 * Detects if user is on a browser with known issues
 */
export default function BrowserWarning() {
  const [showWarning, setShowWarning] = useState(false)
  const [browserInfo, setBrowserInfo] = useState({ name: '', version: '' })

  useEffect(() => {
    const ua = navigator.userAgent
    let browserName = 'Unknown'
    let hasIssues = false

    // Detect Safari
    if (/^((?!chrome|android).)*safari/i.test(ua)) {
      browserName = 'Safari'
      hasIssues = true
    }
    // Detect old browsers
    else if (/MSIE|Trident/.test(ua)) {
      browserName = 'Internet Explorer'
      hasIssues = true
    }
    // Detect mobile browsers
    else if (/Mobile|Android|iPhone|iPad/i.test(ua)) {
      browserName = 'Mobile Browser'
      hasIssues = true
    }

    // Check for WebGL support
    const canvas = document.createElement('canvas')
    const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl')
    if (!gl) {
      hasIssues = true
      browserName = browserName === 'Unknown' ? 'No WebGL Support' : browserName
    }

    if (hasIssues) {
      setBrowserInfo({ name: browserName, version: '' })
      
      // Check if user has already dismissed this warning
      const dismissed = localStorage.getItem('browser_warning_dismissed')
      if (!dismissed) {
        setShowWarning(true)
      }
    }
  }, [])

  const handleDismiss = () => {
    localStorage.setItem('browser_warning_dismissed', 'true')
    setShowWarning(false)
  }

  if (!showWarning) return null

  return (
    <div className="fixed top-20 left-1/2 transform -translate-x-1/2 z-50 max-w-2xl w-full mx-4">
      <div className="bg-yellow-900/95 border-2 border-yellow-500 rounded-lg p-6 shadow-2xl backdrop-blur-sm">
        <div className="flex items-start gap-4">
          {/* Warning Icon */}
          <div className="flex-shrink-0">
            <svg className="w-8 h-8 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>

          {/* Content */}
          <div className="flex-grow">
            <h3 className="text-xl font-bold text-yellow-400 mb-2">
              Browser Compatibility Notice
            </h3>
            <p className="text-gray-200 mb-3">
              You're using <strong>{browserInfo.name}</strong>, which may have limited support for 
              StudyBuddy's face tracking features.
            </p>
            
            <div className="bg-black/30 rounded p-3 mb-3">
              <p className="text-sm text-gray-300 mb-2">
                <strong>For the best experience, we recommend:</strong>
              </p>
              <ul className="text-sm text-gray-300 space-y-1 ml-4">
                <li>✅ Google Chrome (Desktop)</li>
                <li>✅ Microsoft Edge (Desktop)</li>
                <li>✅ Firefox (Desktop)</li>
              </ul>
            </div>

            {browserInfo.name === 'Safari' && (
              <p className="text-sm text-gray-300 mb-3">
                <strong>Safari users:</strong> Face tracking may work but with reduced performance. 
                WebGL and MediaPipe support can be limited.
              </p>
            )}

            {browserInfo.name === 'Mobile Browser' && (
              <p className="text-sm text-gray-300 mb-3">
                <strong>Mobile users:</strong> StudyBuddy is optimized for desktop. Mobile devices 
                may experience high battery drain and reduced accuracy.
              </p>
            )}

            <div className="flex gap-3 mt-4">
              <button
                onClick={handleDismiss}
                className="px-4 py-2 bg-yellow-500 hover:bg-yellow-600 text-black font-semibold rounded transition-colors"
              >
                Continue Anyway
              </button>
              <button
                onClick={handleDismiss}
                className="px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded transition-colors"
              >
                Dismiss
              </button>
            </div>
          </div>

          {/* Close Button */}
          <button
            onClick={handleDismiss}
            className="flex-shrink-0 text-gray-400 hover:text-white transition-colors"
            aria-label="Close"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  )
}
