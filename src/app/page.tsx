'use client'

import { useState, useEffect } from 'react'
import Header from '@/components/Header'
import WebcamFeed from '@/components/WebcamFeed'
import FocusGauge from '@/components/FocusGauge'
import PomodoroTimer from '@/components/PomodoroTimer'
import FidgetGraph from '@/components/FidgetGraph'
import SessionSummaryModal from '@/components/SessionSummaryModal'
import PrivacyBanner from '@/components/PrivacyBanner'
import BrowserWarning from '@/components/BrowserWarning'
import { useFocusTracker } from '@/hooks/useFocusTracker'

/**
 * Main StudyBuddy Dashboard Page
 * 
 * This is the core component that orchestrates all the focus tracking functionality:
 * - Real-time webcam analysis
 * - Focus score calculation
 * - Pomodoro timer integration
 * - Session management
 */
export default function HomePage() {
  const [showSessionSummary, setShowSessionSummary] = useState(false)
  const [isSessionActive, setIsSessionActive] = useState(false)
  
  // Main focus tracking hook that handles all ML processing
  const {
    focusScore,
    gazeStability,
    blinkRate,
    distractionCount,
    fidgetData,
    sessionDuration,
    isLookingAway,
    startSession,
    endSession,
    resetSession
  } = useFocusTracker()

  const handleStartSession = () => {
    startSession()
    setIsSessionActive(true)
  }

  const handleEndSession = () => {
    endSession()
    setIsSessionActive(false)
    setShowSessionSummary(true)
  }

  const handleResetSession = () => {
    resetSession()
    setIsSessionActive(false)
  }

  return (
    <div className="min-h-screen text-white">
      <Header />
      
      {/* Privacy Notice Banner */}
      <div className="bg-primary/20 border border-primary/30 rounded-lg p-4 mx-6 mt-4">
        <p className="text-sm text-center">
          🔒 All video processing happens locally in your browser. No webcam footage is uploaded.
        </p>
      </div>

      <div className="container mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Left Panel - Webcam & Controls */}
          <div className="space-y-6">
            <div className="rounded-xl shadow-lg bg-slate-700/40 p-6">
              <h2 className="text-xl font-semibold mb-4">Live Feed</h2>
              <WebcamFeed />
              
              {/* Gaze Indicator */}
              <div className="mt-4 flex items-center justify-center space-x-4">
                <div className="flex items-center space-x-2">
                  <div className={`w-3 h-3 rounded-full ${isLookingAway ? 'bg-red-500' : 'bg-green-500'}`}></div>
                  <span className="text-sm">
                    {isLookingAway ? 'Looking Away' : 'Focused on Screen'}
                  </span>
                </div>
              </div>
            </div>

            {/* Session Controls */}
            <div className="rounded-xl shadow-lg bg-slate-700/40 p-6">
              <h3 className="text-lg font-semibold mb-4">Session Controls</h3>
              <div className="flex space-x-4">
                {!isSessionActive ? (
                  <button
                    onClick={handleStartSession}
                    className="bg-primary hover:bg-primary/80 px-6 py-2 rounded-lg font-semibold transition-colors"
                  >
                    Start Session
                  </button>
                ) : (
                  <>
                    <button
                      onClick={handleEndSession}
                      className="bg-red-500 hover:bg-red-600 px-6 py-2 rounded-lg font-semibold transition-colors"
                    >
                      End Session
                    </button>
                    <button
                      onClick={handleResetSession}
                      className="bg-gray-500 hover:bg-gray-600 px-6 py-2 rounded-lg font-semibold transition-colors"
                    >
                      Reset
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Right Panel - Metrics & Timer */}
          <div className="space-y-6">
            
            {/* Focus Score Gauge */}
            <div className="rounded-xl shadow-lg bg-slate-700/40 p-6">
              <h2 className="text-xl font-semibold mb-4">Focus Score</h2>
              <FocusGauge score={focusScore} />
            </div>

            {/* Pomodoro Timer */}
            <div className="rounded-xl shadow-lg bg-slate-700/40 p-6">
              <PomodoroTimer 
                isSessionActive={isSessionActive}
                onSessionComplete={handleEndSession}
              />
            </div>

            {/* Live Stats */}
            <div className="rounded-xl shadow-lg bg-slate-700/40 p-6">
              <h3 className="text-lg font-semibold mb-4">Live Statistics</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">
                    {Math.floor(sessionDuration / 60)}:{(sessionDuration % 60).toString().padStart(2, '0')}
                  </div>
                  <div className="text-sm text-gray-300">Duration (mm:ss)</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-secondary">{distractionCount}</div>
                  <div className="text-sm text-gray-300">Distractions</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-400">{Math.round(gazeStability * 100)}%</div>
                  <div className="text-sm text-gray-300">Gaze Stability</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-yellow-400">{blinkRate}</div>
                  <div className="text-sm text-gray-300">Blinks/min</div>
                </div>
              </div>
            </div>

            {/* Fidget Meter */}
            <div className="rounded-xl shadow-lg bg-slate-700/40 p-6">
              <h3 className="text-lg font-semibold mb-4">Movement Activity</h3>
              <FidgetGraph data={fidgetData} />
            </div>
          </div>
        </div>
      </div>

      {/* Session Summary Modal */}
      {showSessionSummary && (
        <SessionSummaryModal
          onClose={() => setShowSessionSummary(false)}
        />
      )}

      {/* Privacy Banner (shows on first visit) */}
      <PrivacyBanner />

      {/* Browser Compatibility Warning */}
      <BrowserWarning />

      {/* Footer with Privacy & Terms Links */}
      <footer className="border-t border-gray-700 mt-8 py-6">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2 text-green-400">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              <span className="text-sm font-medium">100% Private - Your data never leaves your device</span>
            </div>
            <div className="flex gap-6 text-sm">
              <a href="/privacy" className="text-purple-400 hover:text-purple-300 transition-colors">
                Privacy Policy
              </a>
              <a href="/terms" className="text-purple-400 hover:text-purple-300 transition-colors">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
