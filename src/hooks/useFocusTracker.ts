'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
// Dynamic imports will be handled in the initialization function
import { useSessionStore } from '@/store/sessionStore'
import { calculateFocusScore } from '@/lib/scoring'
import { exponentialMovingAverage } from '@/lib/smoothing'
import { calculateDistance, calculateHeadPose, calculateEAR } from '@/lib/math'
import { useMediaPipe } from '@/components/MediaPipeProvider'

/**
 * Landmark indices for MediaPipe Face Mesh
 */
const FACE_LANDMARKS = {
  // Eye landmarks for blink detection
  LEFT_EYE: [362, 385, 387, 263, 373, 380],
  RIGHT_EYE: [33, 160, 158, 133, 153, 144],
  
  // Face contour for head pose
  FACE_OVAL: [10, 338, 297, 332, 284, 251, 389, 356, 454, 323, 361, 288, 397, 365, 379, 378, 400, 377, 152, 148, 176, 149, 150, 136, 172, 58, 132, 93, 234, 127, 162, 21, 54, 103, 67, 109],
  
  // Nose tip for head center tracking
  NOSE_TIP: 1,
  
  // Shoulder/neck area (approximate)
  CHIN: 175
}

/**
 * Main Focus Tracking Hook
 * 
 * Handles all ML processing, focus calculation, and session management
 */
export function useFocusTracker() {
  // Core state
  const [isInitialized, setIsInitialized] = useState(false)
  const [focusScore, setFocusScore] = useState(0)
  const [smoothedFocusScore, setSmoothedFocusScore] = useState(0)
  const [isLookingAway, setIsLookingAway] = useState(false)
  
  // Tracking metrics
  const [gazeStability, setGazeStability] = useState(1)
  const [blinkRate, setBlinkRate] = useState(15)
  const [distractionCount, setDistractionCount] = useState(0)
  const [fidgetData, setFidgetData] = useState<number[]>([])
  const [sessionDuration, setSessionDuration] = useState(0)
  
  // ML data
  const [landmarks, setLandmarks] = useState<any[]>([])
  const [headPose, setHeadPose] = useState<{yaw: number, pitch: number, roll: number} | null>(null)
  
  // Session management
  const { currentSession, createSession, saveSession, addTimelinePoint } = useSessionStore()
  
  // MediaPipe context
  const { isLoaded: isMediaPipeLoaded, error: mediaPipeError, FaceMesh, Camera } = useMediaPipe()
  
  // Refs for tracking
  const faceMeshRef = useRef<any>(null)
  const cameraRef = useRef<any>(null)
  const sessionStartRef = useRef<number>(0)
  const lastFrameTimeRef = useRef<number>(0)
  const frameCountRef = useRef<number>(0)
  const onTargetFramesRef = useRef<number>(0)
  const blinkCountRef = useRef<number>(0)
  const lastBlinkTimeRef = useRef<number>(0)
  const headPositionHistoryRef = useRef<{x: number, y: number}[]>([])
  const lastDistractionTimeRef = useRef<number>(0)
  const eyeClosedFramesRef = useRef<number>(0)

  /**
   * Process MediaPipe results and calculate metrics
   */
  const onResults = useCallback((results: any) => {
    const currentTime = Date.now()
    frameCountRef.current++
    
    if (results.multiFaceLandmarks && results.multiFaceLandmarks.length > 0) {
      const faceLandmarks = results.multiFaceLandmarks[0]
      setLandmarks(faceLandmarks)
      
      // Calculate head pose
      const pose = calculateHeadPose(faceLandmarks)
      setHeadPose(pose)
      
      // Gaze tracking - check if looking at screen
      const isOnTarget = Math.abs(pose.yaw) < 12 && Math.abs(pose.pitch) < 12
      if (isOnTarget) {
        onTargetFramesRef.current++
      }
      
      setIsLookingAway(!isOnTarget)
      
      // Blink detection using Eye Aspect Ratio
      const leftEAR = calculateEAR(faceLandmarks, FACE_LANDMARKS.LEFT_EYE)
      const rightEAR = calculateEAR(faceLandmarks, FACE_LANDMARKS.RIGHT_EYE)
      const avgEAR = (leftEAR + rightEAR) / 2
      
      // EAR threshold for blink detection (typically < 0.3)
      if (avgEAR < 0.25) {
        eyeClosedFramesRef.current++
      } else {
        if (eyeClosedFramesRef.current >= 2) { // Minimum frames for valid blink
          blinkCountRef.current++
          lastBlinkTimeRef.current = currentTime
        }
        eyeClosedFramesRef.current = 0
      }
      
      // Head position tracking for fidget detection
      const noseLandmark = faceLandmarks[FACE_LANDMARKS.NOSE_TIP]
      const headCenter = { x: noseLandmark.x, y: noseLandmark.y }
      
      headPositionHistoryRef.current.push(headCenter)
      if (headPositionHistoryRef.current.length > 60) { // Keep last 60 frames (2 seconds at 30fps)
        headPositionHistoryRef.current.shift()
      }
      
      // Calculate movement for fidget tracking
      let movement = 0
      if (headPositionHistoryRef.current.length > 1) {
        const prev = headPositionHistoryRef.current[headPositionHistoryRef.current.length - 2]
        movement = calculateDistance(prev, headCenter) * 1000 // Scale up for visibility
      }
      
      // Update fidget data (keep last 60 seconds at 1 sample per second)
      if (currentTime - lastFrameTimeRef.current >= 1000) {
        setFidgetData(prev => {
          const newData = [...prev, movement]
          return newData.slice(-60) // Keep last 60 seconds
        })
        lastFrameTimeRef.current = currentTime
      }
      
      // Check for distraction events (face lost for >1.5 seconds handled elsewhere)
      if (!isOnTarget && currentTime - lastDistractionTimeRef.current > 2000) {
        setDistractionCount(prev => prev + 1)
        lastDistractionTimeRef.current = currentTime
      }
      
      // Calculate current focus metrics
      const gaze = frameCountRef.current > 0 ? onTargetFramesRef.current / frameCountRef.current : 0
      setGazeStability(gaze)
      
      // Calculate blink rate (per minute)
      const sessionTime = (currentTime - sessionStartRef.current) / 1000 / 60 // minutes
      const currentBlinkRate = sessionTime > 0 ? blinkCountRef.current / sessionTime : 15
      setBlinkRate(Math.round(currentBlinkRate))
      
      // Calculate overall focus score
      const currentFocusScore = calculateFocusScore({
        gazeStability: gaze,
        blinkRate: currentBlinkRate,
        movementLevel: movement,
        postureScore: 0.8, // Placeholder - would need pose detection
        engagementScore: isOnTarget ? 1 : 0
      })
      
      setFocusScore(currentFocusScore)
      
      // Apply smoothing
      const smoothed = exponentialMovingAverage(currentFocusScore, smoothedFocusScore, 0.2)
      setSmoothedFocusScore(smoothed)
      
      // Add timeline point if session is active
      if (currentSession) {
        addTimelinePoint(currentSession.id, {
          timestamp: currentTime,
          focusScore: smoothed,
          blink: eyeClosedFramesRef.current > 0,
          lookingAway: !isOnTarget,
          movement
        })
      }
    } else {
      // No face detected - potential distraction
      const timeSinceLastFrame = currentTime - lastFrameTimeRef.current
      if (timeSinceLastFrame > 1500) { // 1.5 seconds without face
        setIsLookingAway(true)
        if (currentTime - lastDistractionTimeRef.current > 3000) {
          setDistractionCount(prev => prev + 1)
          lastDistractionTimeRef.current = currentTime
        }
      }
    }
  }, [currentSession, addTimelinePoint, smoothedFocusScore])

  /**
   * Initialize MediaPipe Face Mesh and camera using context
   */
  const initializeTracking = useCallback(async (videoElement: HTMLVideoElement, canvasElement: HTMLCanvasElement) => {
    try {
      console.log('initializeTracking called with:', {
        isMediaPipeLoaded,
        hasFaceMesh: !!FaceMesh,
        hasCamera: !!Camera,
        FaceMeshType: typeof FaceMesh,
        CameraType: typeof Camera
      })
      
      // Check if MediaPipe is loaded
      if (!isMediaPipeLoaded || !FaceMesh || !Camera) {
        console.log('MediaPipe not yet loaded, skipping initialization. Status:', {
          isMediaPipeLoaded,
          hasFaceMesh: !!FaceMesh,
          hasCamera: !!Camera
        })
        return
      }

      if (mediaPipeError) {
        console.error('MediaPipe failed to load:', mediaPipeError)
        return
      }

      console.log('Initializing MediaPipe Face Mesh...')

      // Initialize Face Mesh
      const faceMesh = new FaceMesh({
        locateFile: (file: string) => {
          return `https://cdn.jsdelivr.net/npm/@mediapipe/face_mesh/${file}`
        }
      })

      faceMesh.setOptions({
        maxNumFaces: 1,
        refineLandmarks: true,
        minDetectionConfidence: 0.6,
        minTrackingConfidence: 0.6
      })

      faceMesh.onResults(onResults)
      faceMeshRef.current = faceMesh
      console.log('Face Mesh initialized')

      // Initialize camera
      const camera = new Camera(videoElement, {
        onFrame: async () => {
          if (faceMeshRef.current) {
            await faceMeshRef.current.send({ image: videoElement })
          }
        },
        width: 640,
        height: 480
      })

      await camera.start()
      cameraRef.current = camera
      setIsInitialized(true)
      console.log('Camera started successfully! Face tracking is now active.')

    } catch (error) {
      console.error('Error initializing face tracking:', error)
      console.error('Make sure you have a stable internet connection for MediaPipe CDN access')
      
      // Fallback: Set initialized to true but with limited functionality
      setIsInitialized(true)
    }
  }, [isMediaPipeLoaded, FaceMesh, Camera, mediaPipeError, onResults])

  /**
   * Start a new focus session
   */
  const startSession = useCallback(() => {
    const session = createSession()
    sessionStartRef.current = Date.now()
    
    // Reset counters
    frameCountRef.current = 0
    onTargetFramesRef.current = 0
    blinkCountRef.current = 0
    headPositionHistoryRef.current = []
    setDistractionCount(0)
    setFidgetData([])
    setSessionDuration(0)
    
    // Start duration timer
    const interval = setInterval(() => {
      const elapsed = Math.floor((Date.now() - sessionStartRef.current) / 1000)
      setSessionDuration(elapsed)
    }, 1000)
    
    return () => clearInterval(interval)
  }, [createSession])

  /**
   * End the current session
   */
  const endSession = useCallback(() => {
    if (currentSession) {
      const finalSession = {
        ...currentSession,
        duration: sessionDuration,
        avgFocus: smoothedFocusScore,
        distractions: distractionCount,
        blinkRate: blinkRate
      }
      
      saveSession(finalSession)
    }
  }, [currentSession, sessionDuration, smoothedFocusScore, distractionCount, blinkRate, saveSession])

  /**
   * Reset session data
   */
  const resetSession = useCallback(() => {
    sessionStartRef.current = 0
    frameCountRef.current = 0
    onTargetFramesRef.current = 0
    blinkCountRef.current = 0
    headPositionHistoryRef.current = []
    
    setFocusScore(0)
    setSmoothedFocusScore(0)
    setGazeStability(1)
    setBlinkRate(15)
    setDistractionCount(0)
    setFidgetData([])
    setSessionDuration(0)
    setIsLookingAway(false)
  }, [])

  return {
    // Core state
    isInitialized,
    focusScore: smoothedFocusScore,
    isLookingAway,
    
    // Metrics
    gazeStability,
    blinkRate,
    distractionCount,
    fidgetData,
    sessionDuration,
    
    // ML data
    landmarks,
    headPose,
    
    // Actions
    initializeTracking,
    startSession,
    endSession,
    resetSession
  }
}
