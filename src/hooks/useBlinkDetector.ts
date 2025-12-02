'use client'

import { useState, useCallback } from 'react'
import { calculateEAR } from '@/lib/math'

/**
 * Blink Detection Hook
 * 
 * Specialized hook for detecting and analyzing blink patterns
 * Uses Eye Aspect Ratio (EAR) for accurate blink detection
 */
export function useBlinkDetector() {
  const [blinkCount, setBlinkCount] = useState(0)
  const [blinkRate, setBlinkRate] = useState(15) // blinks per minute
  const [lastBlinkTime, setLastBlinkTime] = useState(0)
  const [blinkHistory, setBlinkHistory] = useState<number[]>([])
  const [averageBlinkDuration, setAverageBlinkDuration] = useState(150) // milliseconds
  const [isBlinking, setIsBlinking] = useState(false)
  
  // Internal state for tracking
  const [eyeClosedFrames, setEyeClosedFrames] = useState(0)
  const [sessionStartTime] = useState(Date.now())

  /**
   * EAR thresholds for blink detection
   */
  const EAR_THRESHOLD = 0.25      // Threshold for closed eye
  const CONSECUTIVE_FRAMES = 2     // Minimum frames for valid blink
  const MAX_BLINK_DURATION = 500   // Maximum blink duration in ms

  /**
   * Process eye landmarks and detect blinks
   */
  const processBlink = useCallback((leftEyeLandmarks: number[], rightEyeLandmarks: number[], faceLandmarks: any[]) => {
    try {
      // Calculate EAR for both eyes
      const leftEAR = calculateEAR(faceLandmarks, leftEyeLandmarks)
      const rightEAR = calculateEAR(faceLandmarks, rightEyeLandmarks)
      const averageEAR = (leftEAR + rightEAR) / 2

      const currentTime = Date.now()

      // Check if eye is closed
      if (averageEAR < EAR_THRESHOLD) {
        setEyeClosedFrames(prev => prev + 1)
        setIsBlinking(true)
      } else {
        // Eye is open - check if we had a valid blink
        if (eyeClosedFrames >= CONSECUTIVE_FRAMES) {
          const blinkDuration = eyeClosedFrames * 33.33 // Assuming 30fps (33.33ms per frame)
          
          // Valid blink if within reasonable duration
          if (blinkDuration <= MAX_BLINK_DURATION) {
            recordBlink(currentTime, blinkDuration)
          }
        }
        
        setEyeClosedFrames(0)
        setIsBlinking(false)
      }

      // Update blink rate periodically
      updateBlinkRate(currentTime)

    } catch (error) {
      console.error('Error processing blink:', error)
    }
  }, [eyeClosedFrames])

  /**
   * Record a detected blink
   */
  const recordBlink = useCallback((timestamp: number, duration: number) => {
    setBlinkCount(prev => prev + 1)
    setLastBlinkTime(timestamp)
    setBlinkHistory(prev => {
      const newHistory = [...prev, timestamp]
      // Keep only last 100 blinks for analysis
      return newHistory.slice(-100)
    })

    // Update average blink duration
    setAverageBlinkDuration(prev => {
      const alpha = 0.2 // Smoothing factor
      return alpha * duration + (1 - alpha) * prev
    })
  }, [])

  /**
   * Update blink rate calculation
   */
  const updateBlinkRate = useCallback((currentTime: number) => {
    const sessionDurationMinutes = (currentTime - sessionStartTime) / 1000 / 60
    
    if (sessionDurationMinutes > 0) {
      const rate = blinkCount / sessionDurationMinutes
      setBlinkRate(Math.round(rate))
    }
  }, [blinkCount, sessionStartTime])

  /**
   * Analyze blink patterns for health indicators
   */
  const analyzeBlinkPatterns = useCallback(() => {
    if (blinkHistory.length < 5) {
      return {
        regularity: 1,
        fatigueLevel: 0,
        stressLevel: 0,
        recommendation: 'Continue monitoring'
      }
    }

    // Calculate blink intervals
    const intervals: number[] = []
    for (let i = 1; i < blinkHistory.length; i++) {
      intervals.push(blinkHistory[i] - blinkHistory[i - 1])
    }

    // Calculate regularity (coefficient of variation)
    const mean = intervals.reduce((sum, interval) => sum + interval, 0) / intervals.length
    const variance = intervals.reduce((sum, interval) => sum + Math.pow(interval - mean, 2), 0) / intervals.length
    const stdDev = Math.sqrt(variance)
    const regularity = 1 - Math.min(1, stdDev / mean) // Higher = more regular

    // Fatigue detection (very low blink rate)
    let fatigueLevel = 0
    if (blinkRate < 8) {
      fatigueLevel = (8 - blinkRate) / 8
    }

    // Stress detection (very high blink rate or irregular pattern)
    let stressLevel = 0
    if (blinkRate > 25) {
      stressLevel = Math.min(1, (blinkRate - 25) / 15)
    } else if (regularity < 0.5) {
      stressLevel = Math.min(1, (0.5 - regularity) * 2)
    }

    // Generate recommendation
    let recommendation = 'Your blink patterns look normal'
    if (fatigueLevel > 0.3) {
      recommendation = 'Consider taking a break - signs of eye fatigue detected'
    } else if (stressLevel > 0.3) {
      recommendation = 'Try to relax - irregular blink patterns may indicate stress'
    } else if (blinkRate > 30) {
      recommendation = 'Very high blink rate - check for eye irritation or distractions'
    }

    return {
      regularity,
      fatigueLevel,
      stressLevel,
      recommendation
    }
  }, [blinkHistory, blinkRate])

  /**
   * Get blink health status
   */
  const getBlinkHealthStatus = useCallback(() => {
    const analysis = analyzeBlinkPatterns()
    
    if (analysis.fatigueLevel > 0.5) {
      return {
        status: 'fatigue',
        color: '#ef4444',
        message: 'Eye fatigue detected'
      }
    } else if (analysis.stressLevel > 0.5) {
      return {
        status: 'stress',
        color: '#f59e0b',
        message: 'Irregular blink pattern'
      }
    } else if (blinkRate >= 12 && blinkRate <= 20) {
      return {
        status: 'healthy',
        color: '#10b981',
        message: 'Healthy blink pattern'
      }
    } else {
      return {
        status: 'monitor',
        color: '#6b7280',
        message: 'Monitor blink patterns'
      }
    }
  }, [analyzeBlinkPatterns, blinkRate])

  /**
   * Reset blink tracking
   */
  const resetTracking = useCallback(() => {
    setBlinkCount(0)
    setBlinkRate(15)
    setLastBlinkTime(0)
    setBlinkHistory([])
    setEyeClosedFrames(0)
    setIsBlinking(false)
  }, [])

  /**
   * Get detailed blink statistics
   */
  const getBlinkStatistics = useCallback(() => {
    const analysis = analyzeBlinkPatterns()
    
    return {
      totalBlinks: blinkCount,
      currentRate: blinkRate,
      averageDuration: Math.round(averageBlinkDuration),
      regularity: Math.round(analysis.regularity * 100),
      lastBlinkAgo: lastBlinkTime > 0 ? Date.now() - lastBlinkTime : null,
      healthStatus: getBlinkHealthStatus(),
      recommendation: analysis.recommendation
    }
  }, [blinkCount, blinkRate, averageBlinkDuration, analyzeBlinkPatterns, lastBlinkTime, getBlinkHealthStatus])

  return {
    // Current state
    blinkCount,
    blinkRate,
    isBlinking,
    lastBlinkTime,
    averageBlinkDuration,
    
    // Functions
    processBlink,
    analyzeBlinkPatterns,
    getBlinkHealthStatus,
    getBlinkStatistics,
    resetTracking
  }
}
