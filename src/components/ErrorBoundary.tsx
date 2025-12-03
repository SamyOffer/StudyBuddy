'use client'

import React from 'react'
import Link from 'next/link'

interface ErrorBoundaryState {
  hasError: boolean
  error?: Error
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error }
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('StudyBuddy Error:', error, errorInfo)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 flex items-center justify-center p-4">
          <div className="max-w-2xl w-full bg-gray-800/50 rounded-xl border-2 border-red-500 p-8">
            <div className="flex items-center gap-4 mb-6">
              <svg className="w-12 h-12 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              <h1 className="text-3xl font-bold text-white">Something Went Wrong</h1>
            </div>

            <p className="text-gray-300 mb-6">
              StudyBuddy encountered an unexpected error. This might be due to browser compatibility, 
              camera access issues, or a temporary glitch.
            </p>

            <div className="bg-black/30 rounded p-4 mb-6">
              <p className="text-sm text-gray-400 font-mono">
                {this.state.error?.message || 'Unknown error occurred'}
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="font-semibold text-white">Try these solutions:</h3>
              <ul className="space-y-2 text-gray-300 ml-4">
                <li>• Refresh the page and try again</li>
                <li>• Check that your camera is connected and not in use</li>
                <li>• Ensure you're using Chrome, Edge, or Firefox</li>
                <li>• Clear your browser cache and cookies</li>
                <li>• Check browser console for detailed error messages</li>
              </ul>
            </div>

            <div className="flex gap-4 mt-8">
              <button
                onClick={() => window.location.reload()}
                className="px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-lg transition-colors"
              >
                Reload Page
              </button>
              <Link
                href="/"
                className="px-6 py-3 bg-gray-700 hover:bg-gray-600 text-white font-semibold rounded-lg transition-colors"
              >
                Go Home
              </Link>
              <Link
                href="/how-to-use"
                className="px-6 py-3 border-2 border-purple-500 text-purple-400 hover:bg-purple-500/20 font-semibold rounded-lg transition-colors"
              >
                Get Help
              </Link>
            </div>

            <p className="text-sm text-gray-500 mt-6">
              If this problem persists, try using a different browser or check the{' '}
              <Link href="/how-to-use" className="text-purple-400 hover:text-purple-300 underline">
                troubleshooting guide
              </Link>
              .
            </p>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}
