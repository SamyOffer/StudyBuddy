import Link from 'next/link'

export default function HowToUsePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 text-white">
      <div className="container mx-auto px-4 py-12 max-w-5xl">
        {/* Header */}
        <div className="mb-8">
          <Link 
            href="/" 
            className="text-purple-400 hover:text-purple-300 transition-colors mb-4 inline-block"
          >
            ← Back to Dashboard
          </Link>
          <h1 className="text-4xl font-bold mb-2">How to Use StudyBuddy</h1>
          <p className="text-gray-400">Get the most out of your focus tracking sessions</p>
        </div>

        {/* Quick Start */}
        <div className="bg-purple-500/20 border-2 border-purple-500 rounded-lg p-6 mb-8">
          <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
            <span>🚀</span> Quick Start
          </h2>
          <ol className="space-y-3 text-gray-300">
            <li className="flex gap-3">
              <span className="font-bold text-purple-400 flex-shrink-0">1.</span>
              <span><strong>Allow Camera Access</strong> when your browser prompts you</span>
            </li>
            <li className="flex gap-3">
              <span className="font-bold text-purple-400 flex-shrink-0">2.</span>
              <span><strong>Position yourself</strong> 2-3 feet from your webcam with good lighting</span>
            </li>
            <li className="flex gap-3">
              <span className="font-bold text-purple-400 flex-shrink-0">3.</span>
              <span><strong>Click "Start Session"</strong> to begin tracking your focus</span>
            </li>
            <li className="flex gap-3">
              <span className="font-bold text-purple-400 flex-shrink-0">4.</span>
              <span><strong>Study naturally</strong> - the app tracks your attention in real-time</span>
            </li>
            <li className="flex gap-3">
              <span className="font-bold text-purple-400 flex-shrink-0">5.</span>
              <span><strong>End session</strong> to see detailed analytics and insights</span>
            </li>
          </ol>
        </div>

        {/* Content Sections */}
        <div className="space-y-8">
          
          {/* Camera Setup */}
          <section>
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <span>📷</span> Camera Setup
            </h2>
            
            <div className="bg-gray-800/50 rounded-lg p-6 space-y-4">
              <div>
                <h3 className="text-lg font-semibold text-purple-400 mb-2">Optimal Position</h3>
                <ul className="list-disc list-inside space-y-2 text-gray-300 ml-4">
                  <li>Sit <strong>2-3 feet</strong> away from your webcam</li>
                  <li>Camera should be at <strong>eye level</strong> or slightly above</li>
                  <li>Keep your face <strong>centered</strong> in the camera view</li>
                  <li>Use a <strong>stable mount</strong> (built-in laptop camera works great)</li>
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-purple-400 mb-2">Lighting Requirements</h3>
                <ul className="list-disc list-inside space-y-2 text-gray-300 ml-4">
                  <li>Ensure <strong>good ambient lighting</strong> on your face</li>
                  <li>Avoid <strong>backlighting</strong> (windows/lights behind you)</li>
                  <li>Natural light from the side works best</li>
                  <li>Use desk lamps if needed for even lighting</li>
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-purple-400 mb-2">Technical Requirements</h3>
                <ul className="list-disc list-inside space-y-2 text-gray-300 ml-4">
                  <li><strong>Resolution:</strong> Minimum 640x480, recommended 720p+</li>
                  <li><strong>Frame Rate:</strong> 30fps recommended for smooth tracking</li>
                  <li><strong>Browser:</strong> Chrome or Edge work best (Firefox also supported)</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Granting Camera Permission */}
          <section>
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <span>🔓</span> Granting Camera Permission
            </h2>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-gray-800/50 rounded-lg p-5">
                <h3 className="text-lg font-semibold text-purple-400 mb-3">Chrome / Edge</h3>
                <ol className="space-y-2 text-gray-300 text-sm">
                  <li>1. Click the <strong>camera icon</strong> in the address bar</li>
                  <li>2. Select <strong>"Always allow"</strong> for this site</li>
                  <li>3. Refresh the page if needed</li>
                </ol>
              </div>

              <div className="bg-gray-800/50 rounded-lg p-5">
                <h3 className="text-lg font-semibold text-purple-400 mb-3">Firefox</h3>
                <ol className="space-y-2 text-gray-300 text-sm">
                  <li>1. Click the <strong>shield icon</strong> in the address bar</li>
                  <li>2. Go to Permissions → Camera → <strong>Allow</strong></li>
                  <li>3. Refresh the page</li>
                </ol>
              </div>

              <div className="bg-gray-800/50 rounded-lg p-5">
                <h3 className="text-lg font-semibold text-purple-400 mb-3">Safari</h3>
                <ol className="space-y-2 text-gray-300 text-sm">
                  <li>1. Safari → <strong>Preferences</strong> → Websites</li>
                  <li>2. Select <strong>Camera</strong> from the left sidebar</li>
                  <li>3. Set localhost to <strong>"Allow"</strong></li>
                </ol>
              </div>

              <div className="bg-green-500/20 border border-green-500 rounded-lg p-5">
                <h3 className="text-lg font-semibold text-green-400 mb-2">Remember</h3>
                <p className="text-gray-300 text-sm">
                  Your camera feed is <strong>never uploaded</strong>. All processing happens locally in your browser!
                </p>
              </div>
            </div>
          </section>

          {/* Understanding the Dashboard */}
          <section>
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <span>📊</span> Understanding the Dashboard
            </h2>

            <div className="space-y-4">
              <div className="bg-gray-800/50 rounded-lg p-5">
                <h3 className="text-lg font-semibold text-purple-400 mb-2">Focus Score (0-100)</h3>
                <p className="text-gray-300 mb-3">
                  Your overall attention level calculated from multiple factors:
                </p>
                <ul className="list-disc list-inside space-y-1 text-gray-300 ml-4 text-sm">
                  <li><strong>Gaze Stability:</strong> Are your eyes looking at the screen?</li>
                  <li><strong>Blink Rate:</strong> Normal blinking patterns (12-20/min is optimal)</li>
                  <li><strong>Head Movement:</strong> Minimal fidgeting indicates better focus</li>
                  <li><strong>Distractions:</strong> Times when you look away for 3+ seconds</li>
                </ul>
              </div>

              <div className="bg-gray-800/50 rounded-lg p-5">
                <h3 className="text-lg font-semibold text-purple-400 mb-2">Live Metrics</h3>
                <ul className="space-y-2 text-gray-300">
                  <li className="flex items-start gap-2">
                    <span className="text-green-400">●</span>
                    <div>
                      <strong>Gaze Stability:</strong> Percentage of time looking at screen
                    </div>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-blue-400">●</span>
                    <div>
                      <strong>Blink Rate:</strong> Blinks per minute (too high/low affects focus)
                    </div>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-yellow-400">●</span>
                    <div>
                      <strong>Distractions:</strong> Number of significant attention breaks
                    </div>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-purple-400">●</span>
                    <div>
                      <strong>Duration:</strong> Total session time
                    </div>
                  </li>
                </ul>
              </div>

              <div className="bg-gray-800/50 rounded-lg p-5">
                <h3 className="text-lg font-semibold text-purple-400 mb-2">Gaze Indicator</h3>
                <div className="flex items-center gap-4 mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded-full bg-green-500"></div>
                    <span className="text-sm text-gray-300">Looking at screen</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded-full bg-red-500"></div>
                    <span className="text-sm text-gray-300">Looking away</span>
                  </div>
                </div>
                <p className="text-gray-300 text-sm">
                  The indicator shows your current gaze direction in real-time
                </p>
              </div>
            </div>
          </section>

          {/* Using the Pomodoro Timer */}
          <section>
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <span>⏱️</span> Using the Pomodoro Timer
            </h2>

            <div className="bg-gray-800/50 rounded-lg p-6 space-y-4">
              <p className="text-gray-300">
                The Pomodoro Technique helps you maintain focus through structured work intervals:
              </p>

              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-blue-500/20 border border-blue-500 rounded-lg p-4">
                  <div className="text-2xl font-bold text-blue-400 mb-2">25 min</div>
                  <div className="text-sm text-gray-300">Focus Session</div>
                </div>
                <div className="bg-green-500/20 border border-green-500 rounded-lg p-4">
                  <div className="text-2xl font-bold text-green-400 mb-2">5 min</div>
                  <div className="text-sm text-gray-300">Short Break</div>
                </div>
                <div className="bg-purple-500/20 border border-purple-500 rounded-lg p-4">
                  <div className="text-2xl font-bold text-purple-400 mb-2">15 min</div>
                  <div className="text-sm text-gray-300">Long Break</div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-purple-400 mb-2">How to Use:</h3>
                <ol className="space-y-2 text-gray-300 ml-4">
                  <li>1. Start a focus session and work for 25 minutes</li>
                  <li>2. Take a 5-minute break when the timer ends</li>
                  <li>3. Repeat for 4 cycles</li>
                  <li>4. After 4 cycles, take a longer 15-minute break</li>
                  <li>5. Customize durations in timer settings if needed</li>
                </ol>
              </div>
            </div>
          </section>

          {/* Tips for Better Tracking */}
          <section>
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <span>💡</span> Tips for Better Tracking
            </h2>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-green-500/20 border border-green-500 rounded-lg p-5">
                <h3 className="text-lg font-semibold text-green-400 mb-3">✅ Do This</h3>
                <ul className="space-y-2 text-gray-300 text-sm">
                  <li>• Maintain good posture and head position</li>
                  <li>• Ensure consistent, bright lighting</li>
                  <li>• Look naturally at your screen</li>
                  <li>• Blink normally - don't try to control it</li>
                  <li>• Position camera at eye level</li>
                  <li>• Use the app during actual study sessions</li>
                </ul>
              </div>

              <div className="bg-red-500/20 border border-red-500 rounded-lg p-5">
                <h3 className="text-lg font-semibold text-red-400 mb-3">❌ Avoid This</h3>
                <ul className="space-y-2 text-gray-300 text-sm">
                  <li>• Extreme head tilting or slouching</li>
                  <li>• Sitting in front of bright windows</li>
                  <li>• Trying to "game" the focus score</li>
                  <li>• Using in poor lighting conditions</li>
                  <li>• Moving camera during sessions</li>
                  <li>• Treating scores as absolute truth</li>
                </ul>
              </div>
            </div>
          </section>

          {/* Session Analytics */}
          <section>
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <span>📈</span> Viewing Session Analytics
            </h2>

            <div className="bg-gray-800/50 rounded-lg p-6">
              <p className="text-gray-300 mb-4">
                After ending a session, you'll see a detailed summary with:
              </p>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <h3 className="text-md font-semibold text-purple-400 mb-2">Session Metrics</h3>
                  <ul className="space-y-1 text-gray-300 text-sm">
                    <li>• Total duration</li>
                    <li>• Average focus score</li>
                    <li>• Peak and lowest scores</li>
                    <li>• Time on target</li>
                    <li>• Total distractions</li>
                    <li>• Blink rate analysis</li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-md font-semibold text-purple-400 mb-2">Visual Insights</h3>
                  <ul className="space-y-1 text-gray-300 text-sm">
                    <li>• Timeline chart of focus levels</li>
                    <li>• Best 5-minute blocks</li>
                    <li>• Weakest 5-minute blocks</li>
                    <li>• Focus consistency percentage</li>
                    <li>• Pattern analysis</li>
                  </ul>
                </div>
              </div>

              <div className="mt-4 p-4 bg-blue-500/20 border border-blue-500 rounded-lg">
                <p className="text-sm text-gray-300">
                  💾 <strong>Pro Tip:</strong> Use the export feature to download your session data as JSON for backup or analysis in other tools.
                </p>
              </div>
            </div>
          </section>

          {/* Troubleshooting */}
          <section>
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <span>🔧</span> Common Issues
            </h2>

            <div className="space-y-3">
              <details className="bg-gray-800/50 rounded-lg">
                <summary className="p-4 cursor-pointer font-semibold text-purple-400 hover:text-purple-300">
                  Camera not detected or "No camera found"
                </summary>
                <div className="px-4 pb-4 text-gray-300 text-sm space-y-2">
                  <p>Try these solutions:</p>
                  <ul className="list-disc list-inside ml-4">
                    <li>Ensure no other app is using your camera (Zoom, Teams, etc.)</li>
                    <li>Check that camera is properly connected</li>
                    <li>Restart your browser</li>
                    <li>Try a different browser (Chrome works best)</li>
                    <li>Check system camera privacy settings</li>
                  </ul>
                </div>
              </details>

              <details className="bg-gray-800/50 rounded-lg">
                <summary className="p-4 cursor-pointer font-semibold text-purple-400 hover:text-purple-300">
                  Face not being detected
                </summary>
                <div className="px-4 pb-4 text-gray-300 text-sm space-y-2">
                  <p>Improve detection by:</p>
                  <ul className="list-disc list-inside ml-4">
                    <li>Improving lighting (add desk lamp or open curtains)</li>
                    <li>Moving closer to camera (2-3 feet is ideal)</li>
                    <li>Removing glasses temporarily if they cause glare</li>
                    <li>Ensuring face is centered in camera view</li>
                    <li>Checking that hair doesn't cover your eyes</li>
                  </ul>
                </div>
              </details>

              <details className="bg-gray-800/50 rounded-lg">
                <summary className="p-4 cursor-pointer font-semibold text-purple-400 hover:text-purple-300">
                  High CPU usage or performance issues
                </summary>
                <div className="px-4 pb-4 text-gray-300 text-sm space-y-2">
                  <p>Optimize performance:</p>
                  <ul className="list-disc list-inside ml-4">
                    <li>Close other browser tabs and applications</li>
                    <li>Use latest browser version</li>
                    <li>Lower camera resolution in system settings</li>
                    <li>Ensure good internet connection (for loading MediaPipe)</li>
                    <li>Try using Chrome or Edge (better WebGL support)</li>
                  </ul>
                </div>
              </details>

              <details className="bg-gray-800/50 rounded-lg">
                <summary className="p-4 cursor-pointer font-semibold text-purple-400 hover:text-purple-300">
                  Focus scores seem inaccurate
                </summary>
                <div className="px-4 pb-4 text-gray-300 text-sm space-y-2">
                  <p>Remember:</p>
                  <ul className="list-disc list-inside ml-4">
                    <li>Scores are estimates based on visual patterns</li>
                    <li>Allow 2-3 minutes for system to calibrate to you</li>
                    <li>Maintain consistent head position and lighting</li>
                    <li>The system tracks trends, not absolute truth</li>
                    <li>Use scores as general guidance, not medical data</li>
                  </ul>
                </div>
              </details>
            </div>
          </section>

          {/* Privacy Reminder */}
          <div className="bg-green-500/20 border-2 border-green-500 rounded-lg p-6 mt-8">
            <div className="flex items-center gap-3 mb-3">
              <svg className="w-8 h-8 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              <h3 className="text-xl font-bold text-green-400">Your Privacy is Protected</h3>
            </div>
            <p className="text-gray-300 mb-3">
              Remember: All video processing happens in your browser. Your webcam feed is never recorded, 
              uploaded, or shared. Only numerical focus scores are saved locally.
            </p>
            <div className="flex gap-4 text-sm">
              <Link href="/privacy" className="text-purple-300 hover:text-purple-200 underline">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-purple-300 hover:text-purple-200 underline">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>

        {/* Footer Navigation */}
        <div className="mt-12 pt-8 border-t border-gray-700 flex flex-wrap gap-6">
          <Link href="/" className="text-purple-400 hover:text-purple-300">
            Dashboard
          </Link>
          <Link href="/privacy" className="text-purple-400 hover:text-purple-300">
            Privacy Policy
          </Link>
          <Link href="/terms" className="text-purple-400 hover:text-purple-300">
            Terms of Service
          </Link>
        </div>
      </div>
    </div>
  )
}
