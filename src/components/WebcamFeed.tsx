'use client'

import { useEffect, useRef, useState } from 'react'
import { useFocusTracker } from '@/hooks/useFocusTracker'

/**
 * WebcamFeed Component
 * 
 * Handles webcam video feed and overlay visualization
 * Shows face detection landmarks and tracking indicators
 */
export default function WebcamFeed() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [isClient, setIsClient] = useState(false)
  const [videoReady, setVideoReady] = useState(false)
  const { initializeTracking, landmarks, headPose, isInitialized } = useFocusTracker()

  useEffect(() => {
    setIsClient(true)
  }, [])

  useEffect(() => {
    if (isClient) {
      startWebcam()
    }
  }, [isClient])

  // Initialize tracking when video is ready
  useEffect(() => {
    if (videoReady && videoRef.current && canvasRef.current && !isInitialized) {
      console.log('Attempting to initialize MediaPipe tracking...')
      initializeTracking(videoRef.current, canvasRef.current)
    }
  }, [videoReady, isInitialized, initializeTracking])

  const startWebcam = async () => {
    try {
      // Check if we're in a browser environment
      if (typeof window === 'undefined' || !navigator.mediaDevices) {
        setError('Webcam access not available in this environment')
        return
      }

      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          width: { ideal: 640 },
          height: { ideal: 480 },
          facingMode: 'user'
        }
      })

      if (videoRef.current) {
        videoRef.current.srcObject = stream
        videoRef.current.onloadedmetadata = () => {
          videoRef.current?.play()
          setIsLoading(false)
          setVideoReady(true)
          console.log('Video ready, waiting for MediaPipe to load...')
        }
      }
    } catch (err) {
      console.error('Error accessing webcam:', err)
      setError('Unable to access webcam. Please check your permissions.')
      setIsLoading(false)
    }
  }

  // Draw face landmarks on canvas overlay
  useEffect(() => {
    if (landmarks && canvasRef.current) {
      const canvas = canvasRef.current
      const ctx = canvas.getContext('2d')
      if (!ctx) return

      // Clear previous drawings
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      
      // Draw face mesh
      ctx.strokeStyle = '#6d6dff'
      ctx.lineWidth = 1
      ctx.fillStyle = '#6d6dff'

      // Draw key facial landmarks
      landmarks.forEach((landmark, index) => {
        const x = landmark.x * canvas.width
        const y = landmark.y * canvas.height

        // Draw dots for key points
        if (index % 10 === 0) { // Sample every 10th point to avoid clutter
          ctx.beginPath()
          ctx.arc(x, y, 2, 0, 2 * Math.PI)
          ctx.fill()
        }
      })

      // Draw head pose indication
      if (headPose) {
        const centerX = canvas.width / 2
        const centerY = canvas.height / 2
        
        // Draw head orientation vector
        const length = 50
        const endX = centerX + Math.sin(headPose.yaw) * length
        const endY = centerY - Math.sin(headPose.pitch) * length

        ctx.strokeStyle = '#a855f7'
        ctx.lineWidth = 3
        ctx.beginPath()
        ctx.moveTo(centerX, centerY)
        ctx.lineTo(endX, endY)
        ctx.stroke()

        // Draw orientation text
        ctx.fillStyle = '#ffffff'
        ctx.font = '12px Arial'
        ctx.fillText(
          `Yaw: ${headPose.yaw.toFixed(1)}° Pitch: ${headPose.pitch.toFixed(1)}°`,
          10,
          20
        )
      }
    }
  }, [landmarks, headPose])

  // Show loading state during hydration
  if (!isClient) {
    return (
      <div className="relative aspect-video bg-slate-800 rounded-lg flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
          <div className="mt-2 text-sm text-gray-400">Loading webcam...</div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="relative aspect-video bg-slate-800 rounded-lg flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-400 mb-2">⚠️ Webcam Error</div>
          <div className="text-sm text-gray-400">{error}</div>
          <button
            onClick={startWebcam}
            className="mt-4 px-4 py-2 bg-primary rounded-lg hover:bg-primary/80 transition-colors"
          >
            Retry
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="relative aspect-video bg-slate-800 rounded-lg overflow-hidden">
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-slate-800">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
            <div className="mt-2 text-sm text-gray-400">Initializing camera...</div>
          </div>
        </div>
      )}
      
      <video
        ref={videoRef}
        className="w-full h-full object-cover"
        autoPlay
        muted
        playsInline
      />
      
      {/* Overlay canvas for landmarks */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
        width={640}
        height={480}
      />
      
      {/* Status overlay */}
      <div className="absolute top-2 left-2 bg-black/50 rounded px-2 py-1 text-xs text-white">
        {isLoading ? 'Loading...' : 'Live'}
      </div>
    </div>
  )
}
