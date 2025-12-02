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
  
  // Iris landmarks for gaze tracking (more accurate than head pose)
  LEFT_IRIS: [468, 469, 470, 471, 472],
  RIGHT_IRIS: [473, 474, 475, 476, 477],
  
  // Eye corners for gaze ratio calculation
  LEFT_EYE_CORNERS: [33, 133], // inner and outer corners
  RIGHT_EYE_CORNERS: [362, 263],
  
  // Face contour for head pose
  FACE_OVAL: [10, 338, 297, 332, 284, 251, 389, 356, 454, 323, 361, 288, 397, 365, 379, 378, 400, 377, 152, 148, 176, 149, 150, 136, 172, 58, 132, 93, 234, 127, 162, 21, 54, 103, 67, 109],
  
  // Nose tip for head center tracking
  NOSE_TIP: 1,
  
  // Shoulder/neck area (approximate)
  CHIN: 175
}

// Global tracker state to avoid closure issues
const trackerState = {
  sessionStart: 0,
  frameCount: 0,
  onTargetFrames: 0,
  blinkCount: 0,
  lastBlinkTime: 0,
  lastFrameTime: Date.now(),
  lastFidgetUpdate: Date.now(), // Separate timer for fidget data
  lastFaceDetectedTime: Date.now(), // Track when face was last seen
  headPositionHistory: [] as {x: number, y: number}[],
  lastDistractionTime: 0,
  eyeClosedFrames: 0,
  lastTimelinePoint: 0, // Track when we last added a timeline point
  offTargetFrames: 0 // Count consecutive frames off target before marking as looking away
}

// Global refs to avoid re-render issues - these persist across hook re-renders
const globalRefs = {
  blinkRate: 15,
  smoothedFocusScore: 0,
  distractionCount: 0,
  sessionDuration: 0
}

// Global MediaPipe instances - shared across all hook instances
const globalMediaPipe = {
  faceMesh: null as any,
  camera: null as any,
  onResults: null as ((results: any) => void) | null,
  durationInterval: null as NodeJS.Timeout | null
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
  
  // Store session in a ref so it's always accessible without causing re-renders
  const currentSessionRef = useRef(currentSession)
  const addTimelinePointRef = useRef(addTimelinePoint)
  
  useEffect(() => {
    currentSessionRef.current = currentSession
    addTimelinePointRef.current = addTimelinePoint
  }, [currentSession, addTimelinePoint])
  
  // Cleanup intervals on unmount
  useEffect(() => {
    return () => {
      if (globalMediaPipe.durationInterval) {
        clearInterval(globalMediaPipe.durationInterval)
      }
    }
  }, [])
  
  // MediaPipe context
  const { isLoaded: isMediaPipeLoaded, error: mediaPipeError, FaceMesh, Camera } = useMediaPipe()
  
  // Use global MediaPipe instances instead of local refs
  const faceMeshRef = { get current() { return globalMediaPipe.faceMesh }, set current(val) { globalMediaPipe.faceMesh = val } }
  const cameraRef = { get current() { return globalMediaPipe.camera }, set current(val) { globalMediaPipe.camera = val } }
  const onResultsRef = { get current() { return globalMediaPipe.onResults }, set current(val) { globalMediaPipe.onResults = val } }
  const durationIntervalRef = { get current() { return globalMediaPipe.durationInterval }, set current(val) { globalMediaPipe.durationInterval = val } }

  /**
   * Process MediaPipe results and calculate metrics
   * This is defined once and reads all values from refs to avoid closure issues
   */
  useEffect(() => {
    onResultsRef.current = (results: any) => {
      const currentTime = Date.now()
      trackerState.frameCount++
      
      if (results.multiFaceLandmarks && results.multiFaceLandmarks.length > 0) {
        // Update that we saw a face
        trackerState.lastFaceDetectedTime = currentTime
        
        const faceLandmarks = results.multiFaceLandmarks[0]
        setLandmarks(faceLandmarks)
        
        // Calculate head pose
        const pose = calculateHeadPose(faceLandmarks)
        setHeadPose(pose)
        
        // Enhanced gaze tracking using iris position relative to eye boundaries
        // This is much more accurate than head pose alone
        const leftIrisCenter = faceLandmarks[468] // Center of left iris
        const rightIrisCenter = faceLandmarks[473] // Center of right iris
        
        // Get eye corner positions
        const leftEyeInner = faceLandmarks[133]
        const leftEyeOuter = faceLandmarks[33]
        const rightEyeInner = faceLandmarks[362]
        const rightEyeOuter = faceLandmarks[263]
        
        // Calculate horizontal gaze ratio (0 = looking far left, 0.5 = center, 1 = far right)
        const leftGazeRatio = (leftIrisCenter.x - leftEyeOuter.x) / (leftEyeInner.x - leftEyeOuter.x)
        const rightGazeRatio = (rightIrisCenter.x - rightEyeOuter.x) / (rightEyeInner.x - rightEyeOuter.x)
        const avgHorizontalGaze = (leftGazeRatio + rightGazeRatio) / 2
        
        // Calculate vertical gaze ratio using eye top/bottom
        const leftEyeTop = faceLandmarks[385]
        const leftEyeBottom = faceLandmarks[380]
        const rightEyeTop = faceLandmarks[387]
        const rightEyeBottom = faceLandmarks[374]
        
        const leftVerticalRatio = (leftIrisCenter.y - leftEyeTop.y) / (leftEyeBottom.y - leftEyeTop.y)
        const rightVerticalRatio = (rightIrisCenter.y - rightEyeTop.y) / (rightEyeBottom.y - rightEyeTop.y)
        const avgVerticalGaze = (leftVerticalRatio + rightVerticalRatio) / 2
        
        // Combine iris gaze with head pose for robust tracking
        // Center gaze: horizontal ~0.4-0.6, vertical ~0.35-0.55
        // Also consider head pose as secondary factor
        const horizontalDeviation = Math.abs(avgHorizontalGaze - 0.5)
        const verticalDeviation = Math.abs(avgVerticalGaze - 0.45)
        const headPoseDeviation = Math.sqrt(pose.yaw * pose.yaw + pose.pitch * pose.pitch) / 60 // Normalize
        
        // Weighted combination: iris position is primary (70%), head pose is secondary (30%)
        const gazeDeviation = (horizontalDeviation * 0.4 + verticalDeviation * 0.4 + headPoseDeviation * 0.2)
        
        // More forgiving threshold: 0.25 = quite forgiving, 0.15 = stricter
        const isOnTarget = gazeDeviation < 0.25
        
        if (isOnTarget) {
          trackerState.onTargetFrames++
          trackerState.offTargetFrames = 0 // Reset off-target counter
          setIsLookingAway(false)
        } else {
          trackerState.offTargetFrames++
          // Only mark as looking away after 45 consecutive frames (~1.5 seconds)
          if (trackerState.offTargetFrames > 45) {
            setIsLookingAway(true)
          }
        }
        
        // Blink detection using Eye Aspect Ratio
        const leftEAR = calculateEAR(faceLandmarks, FACE_LANDMARKS.LEFT_EYE)
        const rightEAR = calculateEAR(faceLandmarks, FACE_LANDMARKS.RIGHT_EYE)
        const avgEAR = (leftEAR + rightEAR) / 2
        
        // EAR threshold for blink detection (typically < 0.3)
        if (avgEAR < 0.25) {
          trackerState.eyeClosedFrames++
        } else {
          if (trackerState.eyeClosedFrames >= 2) { // Minimum frames for valid blink
            trackerState.blinkCount++
            trackerState.lastBlinkTime = currentTime
          }
          trackerState.eyeClosedFrames = 0
        }
        
        // Head position tracking for fidget detection
        const noseLandmark = faceLandmarks[FACE_LANDMARKS.NOSE_TIP]
        const headCenter = { x: noseLandmark.x, y: noseLandmark.y }
        
        trackerState.headPositionHistory.push(headCenter)
        if (trackerState.headPositionHistory.length > 60) { // Keep last 60 frames (2 seconds at 30fps)
          trackerState.headPositionHistory.shift()
        }
        
        // Calculate movement for fidget tracking
        let movement = 0
        if (trackerState.headPositionHistory.length > 1) {
          const prev = trackerState.headPositionHistory[trackerState.headPositionHistory.length - 2]
          movement = calculateDistance(prev, headCenter) * 1000 // Scale up for visibility
        }
        
        // Update fidget data (keep last 60 seconds at 1 sample per second)
        if (currentTime - trackerState.lastFidgetUpdate >= 1000) {
          setFidgetData(prev => {
            const newData = [...prev, movement]
            return newData.slice(-60) // Keep last 60 seconds
          })
          trackerState.lastFidgetUpdate = currentTime
        }
        
        // Check for distraction events (sustained looking away)
        // Only count as distraction if off-target for 90+ frames (~3 seconds) AND 10s cooldown
        if (!isOnTarget && trackerState.offTargetFrames > 90 && currentTime - trackerState.lastDistractionTime > 10000) {
          const newCount = globalRefs.distractionCount + 1
          globalRefs.distractionCount = newCount
          setDistractionCount(newCount)
          trackerState.lastDistractionTime = currentTime
        }
        
        // Calculate current focus metrics
        const gaze = trackerState.frameCount > 0 ? trackerState.onTargetFrames / trackerState.frameCount : 0
        setGazeStability(gaze)
        
        // Calculate blink rate (per minute) - READ FROM GLOBAL STATE
        const sessionStart = trackerState.sessionStart
        let currentBlinkRate = 15 // default
        let sessionTime = 0
        
        if (sessionStart > 0) {
          sessionTime = (currentTime - sessionStart) / 1000 / 60 // minutes
          currentBlinkRate = sessionTime > 0 ? trackerState.blinkCount / sessionTime : 15
        }
        
        const roundedBlinkRate = Math.round(currentBlinkRate)
        setBlinkRate(roundedBlinkRate)
        globalRefs.blinkRate = roundedBlinkRate
        
        // Calculate overall focus score
        const currentFocusScore = calculateFocusScore({
          gazeStability: gaze,
          blinkRate: currentBlinkRate,
          movementLevel: movement,
          postureScore: 0.8, // Placeholder - would need pose detection
          engagementScore: isOnTarget ? 1 : 0
        })
        
        setFocusScore(currentFocusScore)
        
        // Apply smoothing - use ref to get previous value
        const prevSmoothed = globalRefs.smoothedFocusScore
        const smoothed = exponentialMovingAverage(currentFocusScore, prevSmoothed, 0.2)
        globalRefs.smoothedFocusScore = smoothed
        setSmoothedFocusScore(smoothed)
        
        // Add timeline point if session is active (read from ref to avoid closure)
        // Only add a point every 2 seconds to avoid too much data
        const activeSession = currentSessionRef.current
        if (activeSession && currentTime - trackerState.lastTimelinePoint >= 2000) {
          addTimelinePointRef.current(activeSession.id, {
            timestamp: currentTime,
            focusScore: currentFocusScore,
            blink: trackerState.eyeClosedFrames > 0,
            lookingAway: !isOnTarget,
            movement
          })
          trackerState.lastTimelinePoint = currentTime
        }
      } else {
        // No face detected - potential distraction
        const timeSinceLastFace = currentTime - trackerState.lastFaceDetectedTime
        
        // Require 3 seconds without face before marking as looking away
        if (timeSinceLastFace > 3000) {
          setIsLookingAway(true)
          // Count as distraction after 3 seconds AND 10s cooldown
          if (currentTime - trackerState.lastDistractionTime > 10000) {
            const newCount = globalRefs.distractionCount + 1
            globalRefs.distractionCount = newCount
            setDistractionCount(newCount)
            trackerState.lastDistractionTime = currentTime
          }
        }
      }
    }
  }, []) // Empty dependencies - function created once and reads everything from global state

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

      // Use a wrapper function that always calls the latest onResults from the ref
      faceMesh.onResults((results: any) => {
        if (onResultsRef.current) {
          onResultsRef.current(results)
        }
      })
      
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
  }, [isMediaPipeLoaded, FaceMesh, Camera, mediaPipeError])

  /**
   * Start a new focus session
   */
  const startSession = useCallback(() => {
    const session = createSession()
    const now = Date.now()
    
    trackerState.sessionStart = now
    trackerState.lastFidgetUpdate = now
    trackerState.lastFaceDetectedTime = now
    
    // Reset counters but keep frame count going
    trackerState.blinkCount = 0
    trackerState.onTargetFrames = 0
    trackerState.headPositionHistory = []
    setDistractionCount(0)
    setFidgetData([])
    setSessionDuration(0)
    
    // Reset global refs
    globalRefs.blinkRate = 15
    globalRefs.smoothedFocusScore = 0
    globalRefs.distractionCount = 0
    globalRefs.sessionDuration = 0
    
    // Clear any existing interval
    if (durationIntervalRef.current) {
      clearInterval(durationIntervalRef.current)
    }
    
    // Start duration timer
    durationIntervalRef.current = setInterval(() => {
      if (trackerState.sessionStart > 0) {
        const elapsed = Math.floor((Date.now() - trackerState.sessionStart) / 1000)
        setSessionDuration(elapsed)
        globalRefs.sessionDuration = elapsed
      }
    }, 1000)
  }, [createSession])

  /**
   * End the current session
   */
  const endSession = useCallback(() => {
    if (currentSession) {
      // Read current values from globalRefs
      const finalSession = {
        ...currentSession,
        duration: globalRefs.sessionDuration,
        avgFocus: globalRefs.smoothedFocusScore,
        distractions: globalRefs.distractionCount,
        blinkRate: globalRefs.blinkRate
      }
      
      saveSession(finalSession)
      
      // Stop the duration timer
      if (durationIntervalRef.current) {
        clearInterval(durationIntervalRef.current)
        durationIntervalRef.current = null
      }
      
      // Reset the global session start to mark session as ended
      trackerState.sessionStart = 0
    }
  }, [currentSession, saveSession])

  /**
   * Reset session data
   */
  const resetSession = useCallback(() => {
    // Stop the duration timer
    if (durationIntervalRef.current) {
      clearInterval(durationIntervalRef.current)
      durationIntervalRef.current = null
    }
    
    trackerState.sessionStart = 0
    trackerState.frameCount = 0
    trackerState.onTargetFrames = 0
    trackerState.offTargetFrames = 0
    trackerState.blinkCount = 0
    trackerState.headPositionHistory = []
    
    setFocusScore(0)
    setSmoothedFocusScore(0)
    setGazeStability(1)
    setBlinkRate(15)
    setDistractionCount(0)
    setFidgetData([])
    setSessionDuration(0)
    setIsLookingAway(false)
    
    // Reset global refs
    globalRefs.blinkRate = 15
    globalRefs.smoothedFocusScore = 0
    globalRefs.distractionCount = 0
    globalRefs.sessionDuration = 0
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
