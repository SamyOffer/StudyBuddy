'use client'

import { useState, useEffect, useRef } from 'react'
// Dynamic imports will be handled in the initialization function

/**
 * Pose Detection Hook using MediaPipe Holistic
 * 
 * Provides pose landmarks for posture analysis
 * Tracks shoulders, spine alignment, and sitting posture
 */
export function usePose() {
  const [isInitialized, setIsInitialized] = useState(false)
  const [poseLandmarks, setPoseLandmarks] = useState<any[]>([])
  const [shoulderAngle, setShoulderAngle] = useState<number>(0)
  const [postureScore, setPostureScore] = useState<number>(1)
  
  const holisticRef = useRef<any>(null)
  const cameraRef = useRef<any>(null)

  /**
   * Initialize MediaPipe Holistic for pose detection with dynamic imports
   */
  const initializePose = async (videoElement: HTMLVideoElement) => {
    try {
      // Dynamic imports to avoid SSR issues
      const { Holistic } = await import('@mediapipe/holistic')
      const { Camera } = await import('@mediapipe/camera_utils')

      const holistic = new Holistic({
        locateFile: (file: string) => {
          return `https://cdn.jsdelivr.net/npm/@mediapipe/holistic/${file}`
        }
      })

      holistic.setOptions({
        modelComplexity: 1,
        smoothLandmarks: true,
        enableSegmentation: false,
        smoothSegmentation: false,
        refineFaceLandmarks: false,
        minDetectionConfidence: 0.5,
        minTrackingConfidence: 0.5
      })

      holistic.onResults(onPoseResults)
      holisticRef.current = holistic

      const camera = new Camera(videoElement, {
        onFrame: async () => {
          if (holisticRef.current) {
            await holisticRef.current.send({ image: videoElement })
          }
        },
        width: 640,
        height: 480
      })

      await camera.start()
      cameraRef.current = camera
      setIsInitialized(true)

    } catch (error) {
      console.error('Error initializing pose detection:', error)
    }
  }

  /**
   * Process pose detection results
   */
  const onPoseResults = (results: any) => {
    if (results.poseLandmarks) {
      setPoseLandmarks(results.poseLandmarks)
      
      // Calculate shoulder angle for posture analysis
      const leftShoulder = results.poseLandmarks[11]  // Left shoulder
      const rightShoulder = results.poseLandmarks[12] // Right shoulder
      
      if (leftShoulder && rightShoulder) {
        const angle = Math.atan2(
          rightShoulder.y - leftShoulder.y,
          rightShoulder.x - leftShoulder.x
        ) * 180 / Math.PI
        
        setShoulderAngle(angle)
        
        // Calculate posture score
        // Good posture: shoulders level (angle close to 0)
        const angleDeviation = Math.abs(angle)
        const score = Math.max(0, 1 - angleDeviation / 30) // 30 degrees max deviation
        setPostureScore(score)
      }
    }
  }

  /**
   * Cleanup resources
   */
  const cleanup = () => {
    if (cameraRef.current) {
      cameraRef.current.stop()
    }
    if (holisticRef.current) {
      holisticRef.current.close()
    }
    setIsInitialized(false)
  }

  useEffect(() => {
    return cleanup
  }, [])

  return {
    isInitialized,
    poseLandmarks,
    shoulderAngle,
    postureScore,
    initializePose,
    cleanup
  }
}
