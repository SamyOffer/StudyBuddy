import Link from 'next/link'

export default function TermsPage() {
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
          <h1 className="text-4xl font-bold mb-2">Terms of Service</h1>
          <p className="text-gray-400">Last updated: December 2, 2025</p>
        </div>

        {/* Important Disclaimer */}
        <div className="bg-yellow-500/20 border-2 border-yellow-500 rounded-lg p-6 mb-8">
          <div className="flex items-center gap-3 mb-3">
            <svg className="w-8 h-8 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <h2 className="text-2xl font-bold text-yellow-400">Educational Tool Only</h2>
          </div>
          <p className="text-lg">
            <strong>StudyBuddy is an educational and productivity tool.</strong> It is not a medical device 
            and should not be used for diagnosis, treatment, or monitoring of any medical condition.
          </p>
        </div>

        {/* Content */}
        <div className="space-y-8">
          {/* Acceptance */}
          <section>
            <h2 className="text-2xl font-bold mb-4">1. Acceptance of Terms</h2>
            <p className="text-gray-300 leading-relaxed">
              By accessing and using StudyBuddy, you accept and agree to be bound by these Terms of Service. 
              If you do not agree to these terms, please do not use this application.
            </p>
          </section>

          {/* Description */}
          <section>
            <h2 className="text-2xl font-bold mb-4">2. Description of Service</h2>
            <p className="text-gray-300 mb-3">
              StudyBuddy is a <strong>web-based focus tracking and productivity tool</strong> that uses:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-300 ml-4">
              <li>Computer vision to analyze gaze direction and attention</li>
              <li>Blink detection to estimate focus levels</li>
              <li>Pomodoro timer for structured work sessions</li>
              <li>Session analytics for productivity insights</li>
            </ul>
            <p className="text-gray-300 mt-3">
              All processing occurs locally in your browser. No data is transmitted to external servers.
            </p>
          </section>

          {/* Intended Use */}
          <section>
            <h2 className="text-2xl font-bold mb-4">3. Intended Use</h2>
            <h3 className="text-xl font-semibold mb-3 text-green-400">✅ Appropriate Uses:</h3>
            <ul className="list-disc list-inside space-y-2 text-gray-300 mb-4 ml-4">
              <li>Personal productivity tracking</li>
              <li>Study session management</li>
              <li>Focus habit development</li>
              <li>Time management practice</li>
              <li>Educational exploration of computer vision</li>
            </ul>

            <h3 className="text-xl font-semibold mb-3 text-red-400">❌ Inappropriate Uses:</h3>
            <ul className="list-disc list-inside space-y-2 text-gray-300 ml-4">
              <li>Medical diagnosis or treatment of ADHD or other conditions</li>
              <li>Clinical assessment or monitoring</li>
              <li>Employee surveillance or monitoring without consent</li>
              <li>Student assessment or grading</li>
              <li>Any use requiring medical accuracy or certification</li>
              <li>Safety-critical applications</li>
            </ul>
          </section>

          {/* No Medical Claims */}
          <section>
            <h2 className="text-2xl font-bold mb-4">4. No Medical or Diagnostic Claims</h2>
            <div className="bg-red-500/20 border-2 border-red-500 rounded-lg p-6">
              <p className="text-gray-300 leading-relaxed mb-3">
                <strong>IMPORTANT:</strong> StudyBuddy is NOT a medical device and has NOT been evaluated 
                by the FDA or any medical regulatory body.
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-300 ml-4">
                <li>It cannot diagnose ADHD, attention disorders, or any medical condition</li>
                <li>It cannot replace professional medical advice or treatment</li>
                <li>Focus scores are estimates based on simple heuristics, not clinical measurements</li>
                <li>Results should not be used to make medical or educational decisions</li>
              </ul>
              <p className="text-gray-300 mt-3">
                If you have concerns about attention, focus, or related issues, please consult a qualified 
                healthcare professional.
              </p>
            </div>
          </section>

          {/* Accuracy Disclaimer */}
          <section>
            <h2 className="text-2xl font-bold mb-4">5. Accuracy and Reliability</h2>
            <p className="text-gray-300 mb-3">
              StudyBuddy provides <strong>estimates</strong> based on computer vision analysis. Accuracy is affected by:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-300 ml-4">
              <li>Lighting conditions</li>
              <li>Camera quality and positioning</li>
              <li>Facial features and expressions</li>
              <li>Eyewear (glasses, contacts)</li>
              <li>Head position and movement</li>
              <li>Browser and device performance</li>
            </ul>
            <p className="text-gray-300 mt-3">
              <strong>We make no guarantees</strong> about the accuracy, completeness, or reliability of focus 
              scores or other metrics provided by the application.
            </p>
          </section>

          {/* User Responsibilities */}
          <section>
            <h2 className="text-2xl font-bold mb-4">6. User Responsibilities</h2>
            <p className="text-gray-300 mb-3">You agree to:</p>
            <ul className="list-disc list-inside space-y-2 text-gray-300 ml-4">
              <li>Use StudyBuddy only for personal, non-commercial purposes</li>
              <li>Not use the application to monitor others without their explicit consent</li>
              <li>Comply with all applicable laws and regulations</li>
              <li>Use the tool responsibly and not rely solely on its output</li>
              <li>Maintain reasonable expectations about accuracy and functionality</li>
            </ul>
          </section>

          {/* Camera Access */}
          <section>
            <h2 className="text-2xl font-bold mb-4">7. Camera Access and Privacy</h2>
            <p className="text-gray-300 mb-3">
              StudyBuddy requires camera access to function. By granting camera permission:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-300 ml-4">
              <li>You confirm you own or have permission to use the camera</li>
              <li>You understand all processing is local and private (see <Link href="/privacy" className="text-purple-400 hover:text-purple-300">Privacy Policy</Link>)</li>
              <li>You can revoke camera access at any time in browser settings</li>
              <li>You are responsible for ensuring use complies with local privacy laws</li>
            </ul>
          </section>

          {/* No Warranty */}
          <section>
            <h2 className="text-2xl font-bold mb-4">8. No Warranty</h2>
            <div className="bg-gray-800/50 rounded-lg p-6">
              <p className="text-gray-300 leading-relaxed mb-3">
                StudyBuddy is provided <strong>"AS IS"</strong> and <strong>"AS AVAILABLE"</strong> without 
                warranties of any kind, either express or implied, including but not limited to:
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-300 ml-4">
                <li>Warranties of merchantability</li>
                <li>Fitness for a particular purpose</li>
                <li>Non-infringement</li>
                <li>Accuracy or reliability</li>
                <li>Uninterrupted or error-free operation</li>
              </ul>
            </div>
          </section>

          {/* Limitation of Liability */}
          <section>
            <h2 className="text-2xl font-bold mb-4">9. Limitation of Liability</h2>
            <p className="text-gray-300 mb-3">
              To the maximum extent permitted by law, the creators of StudyBuddy shall not be liable for:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-300 ml-4">
              <li>Any indirect, incidental, special, or consequential damages</li>
              <li>Loss of data, profits, or productivity</li>
              <li>Decisions made based on application output</li>
              <li>Technical malfunctions or inaccuracies</li>
              <li>Any damages resulting from use or inability to use the application</li>
            </ul>
            <p className="text-gray-300 mt-3">
              <strong>Your use of StudyBuddy is at your own risk.</strong>
            </p>
          </section>

          {/* Browser Compatibility */}
          <section>
            <h2 className="text-2xl font-bold mb-4">10. Browser and Device Requirements</h2>
            <p className="text-gray-300 mb-3">
              StudyBuddy requires:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-300 ml-4">
              <li>Modern web browser (Chrome, Firefox, Edge, Safari)</li>
              <li>JavaScript enabled</li>
              <li>WebGL support</li>
              <li>Webcam access</li>
              <li>Reasonable computing resources</li>
            </ul>
            <p className="text-gray-300 mt-3">
              We do not guarantee compatibility with all browsers, devices, or configurations.
            </p>
          </section>

          {/* Data Storage */}
          <section>
            <h2 className="text-2xl font-bold mb-4">11. Data Storage</h2>
            <p className="text-gray-300 mb-3">
              Session data is stored locally in your browser's localStorage. You are responsible for:
            </p>
            <ul className="list-disc list-inside space-y-2 text-gray-300 ml-4">
              <li>Backing up important data using the export feature</li>
              <li>Understanding that clearing browser data will delete your sessions</li>
              <li>Managing storage limits on your device</li>
            </ul>
            <p className="text-gray-300 mt-3">
              We are not responsible for any loss of data stored in your browser.
            </p>
          </section>

          {/* Third-Party Software */}
          <section>
            <h2 className="text-2xl font-bold mb-4">12. Third-Party Software</h2>
            <p className="text-gray-300 mb-3">
              StudyBuddy uses open-source libraries including MediaPipe (Google). These are subject to 
              their own licenses and terms. We are not responsible for third-party software functionality 
              or availability.
            </p>
          </section>

          {/* Modifications */}
          <section>
            <h2 className="text-2xl font-bold mb-4">13. Modifications to Service</h2>
            <p className="text-gray-300">
              We reserve the right to modify, suspend, or discontinue StudyBuddy at any time without notice. 
              We are not liable for any modification, suspension, or discontinuation of the service.
            </p>
          </section>

          {/* Changes to Terms */}
          <section>
            <h2 className="text-2xl font-bold mb-4">14. Changes to Terms</h2>
            <p className="text-gray-300">
              We may update these Terms of Service at any time. Changes will be posted on this page with 
              an updated "Last updated" date. Continued use of StudyBuddy after changes constitutes 
              acceptance of the modified terms.
            </p>
          </section>

          {/* Governing Law */}
          <section>
            <h2 className="text-2xl font-bold mb-4">15. Governing Law</h2>
            <p className="text-gray-300">
              These terms shall be governed by and construed in accordance with applicable local laws, 
              without regard to conflict of law provisions.
            </p>
          </section>

          {/* Contact */}
          <section>
            <h2 className="text-2xl font-bold mb-4">16. Contact</h2>
            <p className="text-gray-300">
              Questions about these terms? Please refer to our documentation or open an issue on our 
              GitHub repository (if available).
            </p>
          </section>

          {/* Summary Box */}
          <div className="bg-purple-500/20 border-2 border-purple-500 rounded-lg p-6 mt-8">
            <h3 className="text-xl font-bold mb-3">Terms Summary</h3>
            <ul className="space-y-2 text-gray-300">
              <li>📚 Educational/productivity tool only</li>
              <li>⚕️ Not for medical use or diagnosis</li>
              <li>🎯 No accuracy guarantees</li>
              <li>⚠️ Use at your own risk</li>
              <li>🔒 Your data stays local</li>
              <li>✅ Free to use for personal purposes</li>
            </ul>
          </div>
        </div>

        {/* Footer Links */}
        <div className="mt-12 pt-8 border-t border-gray-700 flex gap-6">
          <Link href="/" className="text-purple-400 hover:text-purple-300">
            Home
          </Link>
          <Link href="/privacy" className="text-purple-400 hover:text-purple-300">
            Privacy Policy
          </Link>
        </div>
      </div>
    </div>
  )
}
