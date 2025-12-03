import Link from 'next/link'

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 text-white">
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        {/* Header */}
        <div className="mb-8">
          <Link 
            href="/" 
            className="text-purple-400 hover:text-purple-300 transition-colors mb-4 inline-block"
          >
            ← Back to Dashboard
          </Link>
          <h1 className="text-4xl font-bold mb-2">Privacy Policy</h1>
          <p className="text-gray-400">Last updated: December 2, 2025</p>
        </div>

        {/* Privacy First Badge */}
        <div className="bg-green-500/20 border-2 border-green-500 rounded-lg p-6 mb-8">
          <div className="flex items-center gap-3 mb-3">
            <svg className="w-8 h-8 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
            <h2 className="text-2xl font-bold text-green-400">Privacy First</h2>
          </div>
          <p className="text-lg">
            <strong>Your webcam data never leaves your device.</strong> StudyBuddy processes everything locally in your browser. 
            We don't collect, store, or transmit any video data.
          </p>
        </div>

        {/* Content */}
        <div className="space-y-8">
          {/* Overview */}
          <section>
            <h2 className="text-2xl font-bold mb-4">Overview</h2>
            <p className="text-gray-300 leading-relaxed">
              StudyBuddy is designed with privacy as the top priority. All facial recognition, eye tracking, 
              and focus analysis happens entirely within your web browser using client-side machine learning. 
              No video frames, images, or personal data are ever uploaded to any server.
            </p>
          </section>

          {/* What We Collect */}
          <section>
            <h2 className="text-2xl font-bold mb-4">What We Collect</h2>
            
            <h3 className="text-xl font-semibold mb-3 text-purple-400">Camera Access</h3>
            <ul className="list-disc list-inside space-y-2 text-gray-300 mb-4 ml-4">
              <li><strong>Purpose:</strong> Real-time focus tracking and eye gaze analysis</li>
              <li><strong>Processing:</strong> 100% local in your browser using MediaPipe</li>
              <li><strong>Storage:</strong> Zero - video frames are never saved</li>
              <li><strong>Transmission:</strong> None - no video data leaves your device</li>
              <li><strong>Control:</strong> You can revoke camera permission at any time</li>
            </ul>

            <h3 className="text-xl font-semibold mb-3 text-purple-400">Session Data (Stored Locally)</h3>
            <p className="text-gray-300 mb-2">
              The following data is stored <strong>only in your browser's localStorage</strong>:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-300 ml-4">
              <li>Session duration and timestamps</li>
              <li>Aggregate focus scores (no video/images)</li>
              <li>Blink rate statistics</li>
              <li>Distraction counts</li>
              <li>Timer preferences (Pomodoro settings)</li>
              <li>Theme preferences (dark/light mode)</li>
            </ul>
          </section>

          {/* What We DON'T Collect */}
          <section>
            <h2 className="text-2xl font-bold mb-4 text-red-400">What We DON'T Collect</h2>
            <ul className="list-disc list-inside space-y-2 text-gray-300 ml-4">
              <li>❌ No video recordings or screenshots</li>
              <li>❌ No facial images or biometric data</li>
              <li>❌ No personal information (name, email, etc.)</li>
              <li>❌ No IP addresses or location data</li>
              <li>❌ No browsing history or tracking cookies</li>
              <li>❌ No user accounts or passwords</li>
              <li>❌ No analytics or usage tracking</li>
            </ul>
          </section>

          {/* How It Works */}
          <section>
            <h2 className="text-2xl font-bold mb-4">How Local Processing Works</h2>
            <div className="bg-gray-800/50 rounded-lg p-6 space-y-4">
              <div>
                <h3 className="text-lg font-semibold text-purple-400 mb-2">1. Camera Access</h3>
                <p className="text-gray-300">
                  Your browser requests camera permission. Video stream stays in your browser's memory.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-purple-400 mb-2">2. Face Detection</h3>
                <p className="text-gray-300">
                  MediaPipe (Google's open-source ML library) analyzes video frames to detect facial landmarks. 
                  This happens in your browser's JavaScript engine.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-purple-400 mb-2">3. Focus Calculation</h3>
                <p className="text-gray-300">
                  Eye position, blink rate, and gaze direction are calculated from landmarks. 
                  Only numerical scores are kept - no images.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-purple-400 mb-2">4. Local Storage</h3>
                <p className="text-gray-300">
                  Session statistics (numbers only) are saved to your browser's localStorage. 
                  This data never leaves your device.
                </p>
              </div>
            </div>
          </section>

          {/* Data Control */}
          <section>
            <h2 className="text-2xl font-bold mb-4">Your Data Control</h2>
            <ul className="list-disc list-inside space-y-2 text-gray-300 ml-4">
              <li><strong>Export:</strong> Download all your session data as JSON</li>
              <li><strong>Delete:</strong> Clear all data from settings at any time</li>
              <li><strong>Camera Off:</strong> Revoke camera permission in browser settings</li>
              <li><strong>No Account:</strong> No sign-up means nothing to delete from servers</li>
            </ul>
          </section>

          {/* Third-Party Services */}
          <section>
            <h2 className="text-2xl font-bold mb-4">Third-Party Services</h2>
            <h3 className="text-xl font-semibold mb-3 text-purple-400">MediaPipe (Google)</h3>
            <ul className="list-disc list-inside space-y-2 text-gray-300 mb-4 ml-4">
              <li>Open-source ML library loaded from CDN (cdn.jsdelivr.net)</li>
              <li>Runs entirely in your browser</li>
              <li>No data sent to Google</li>
              <li>License: Apache 2.0</li>
            </ul>

            <h3 className="text-xl font-semibold mb-3 text-purple-400">Hosting</h3>
            <p className="text-gray-300">
              This website is hosted as a static site. No server-side processing or data collection occurs.
            </p>
          </section>

          {/* Browser Storage */}
          <section>
            <h2 className="text-2xl font-bold mb-4">Browser Storage Details</h2>
            <p className="text-gray-300 mb-3">
              StudyBuddy uses browser localStorage to save your session history and preferences. 
              This storage:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-300 ml-4">
              <li>Is isolated per domain (only this website can access it)</li>
              <li>Persists across browser sessions</li>
              <li>Can be cleared in your browser settings</li>
              <li>Is limited to ~5-10MB depending on your browser</li>
              <li>Is not shared between devices or browsers</li>
            </ul>
          </section>

          {/* Children's Privacy */}
          <section>
            <h2 className="text-2xl font-bold mb-4">Children's Privacy</h2>
            <p className="text-gray-300">
              StudyBuddy does not knowingly collect any personal information from children. 
              Since all processing is local and no data is transmitted, children can use this 
              tool safely under parental supervision.
            </p>
          </section>

          {/* Changes to Policy */}
          <section>
            <h2 className="text-2xl font-bold mb-4">Changes to This Policy</h2>
            <p className="text-gray-300">
              We may update this privacy policy from time to time. Any changes will be posted on 
              this page with an updated "Last updated" date. Since we don't collect contact information, 
              we cannot notify you directly of changes.
            </p>
          </section>

          {/* Contact */}
          <section>
            <h2 className="text-2xl font-bold mb-4">Questions?</h2>
            <p className="text-gray-300">
              If you have questions about this privacy policy or how StudyBuddy works, please:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-300 mt-3 ml-4">
              <li>Review the <Link href="/terms" className="text-purple-400 hover:text-purple-300">Terms of Service</Link></li>
              <li>Check the FAQ section</li>
              <li>Open an issue on our GitHub repository (if open source)</li>
            </ul>
          </section>

          {/* Summary Box */}
          <div className="bg-purple-500/20 border-2 border-purple-500 rounded-lg p-6 mt-8">
            <h3 className="text-xl font-bold mb-3">Privacy Summary</h3>
            <ul className="space-y-2 text-gray-300">
              <li>✅ All processing happens in your browser</li>
              <li>✅ No video data is ever uploaded</li>
              <li>✅ No personal information collected</li>
              <li>✅ No user accounts or tracking</li>
              <li>✅ Full control over your data</li>
              <li>✅ Export and delete anytime</li>
            </ul>
          </div>
        </div>

        {/* Footer Links */}
        <div className="mt-12 pt-8 border-t border-gray-700 flex gap-6">
          <Link href="/" className="text-purple-400 hover:text-purple-300">
            Home
          </Link>
          <Link href="/terms" className="text-purple-400 hover:text-purple-300">
            Terms of Service
          </Link>
        </div>
      </div>
    </div>
  )
}
