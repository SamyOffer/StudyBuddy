/**
 * Focus Score Calculation Engine
 * 
 * Implements the weighted focus scoring algorithm that combines:
 * - Gaze stability (50%)
 * - Movement/fidgeting (20%) 
 * - Blink patterns (10%)
 * - Posture analysis (10%)
 * - Engagement metrics (10%)
 */

import { normalize } from './math'

/**
 * Interface for focus calculation inputs
 */
export interface FocusMetrics {
  gazeStability: number      // 0-1, percentage of time looking at screen
  blinkRate: number         // Blinks per minute
  movementLevel: number     // Head movement intensity
  postureScore: number      // Posture quality (0-1)
  engagementScore: number   // Overall engagement (0-1)
}

/**
 * Optimal ranges for each metric
 */
const OPTIMAL_RANGES = {
  BLINK_RATE: { min: 12, max: 20 },    // Normal blink rate per minute
  MOVEMENT_THRESHOLD: 0.02,             // Low movement threshold
  GAZE_THRESHOLD: 0.8,                  // Minimum gaze stability for good focus
}

/**
 * Calculate overall focus score using weighted formula
 * 
 * Formula: focus_score = 0.50 * gaze + 0.20 * (1 - fidget) + 0.10 * blink + 0.10 * posture + 0.10 * engagement
 * 
 * @param metrics - Object containing all focus-related measurements
 * @returns Focus score from 0-100
 */
export function calculateFocusScore(metrics: FocusMetrics): number {
  try {
    // Normalize gaze stability (0-1)
    const gazeNorm = Math.max(0, Math.min(1, metrics.gazeStability))
    
    // Normalize blink rate (optimal range: 12-20 blinks/min)
    const blinkNorm = normalizeBlinkRate(metrics.blinkRate)
    
    // Normalize movement (lower movement = higher score)
    const fidgetNorm = normalizeMovement(metrics.movementLevel)
    
    // Normalize posture (already 0-1)
    const postureNorm = Math.max(0, Math.min(1, metrics.postureScore))
    
    // Normalize engagement (already 0-1)
    const engagementNorm = Math.max(0, Math.min(1, metrics.engagementScore))
    
    // Apply weighted formula
    const focusScore = 
      0.50 * gazeNorm +
      0.20 * (1 - fidgetNorm) +
      0.10 * blinkNorm +
      0.10 * postureNorm +
      0.10 * engagementNorm
    
    // Convert to 0-100 scale and ensure valid range
    return Math.max(0, Math.min(100, focusScore * 100))
    
  } catch (error) {
    console.error('Error calculating focus score:', error)
    return 0
  }
}

/**
 * Normalize blink rate to 0-1 score
 * 
 * Optimal: 12-20 blinks/min
 * Too few (<10): fatigue/drowsiness 
 * Too many (>25): distraction/stress
 */
function normalizeBlinkRate(blinkRate: number): number {
  const { min, max } = OPTIMAL_RANGES.BLINK_RATE
  
  if (blinkRate >= min && blinkRate <= max) {
    return 1.0 // Optimal range
  } else if (blinkRate < min) {
    // Too few blinks (fatigue)
    return normalize(blinkRate, 0, min)
  } else {
    // Too many blinks (distraction)
    const penalty = Math.min(1, (blinkRate - max) / 20)
    return Math.max(0, 1 - penalty)
  }
}

/**
 * Normalize movement level to 0-1 score
 * 
 * Lower movement indicates better focus
 * Higher movement suggests fidgeting or restlessness
 */
function normalizeMovement(movementLevel: number): number {
  const threshold = OPTIMAL_RANGES.MOVEMENT_THRESHOLD
  
  if (movementLevel <= threshold) {
    return 0 // Low movement is good (will be inverted in main formula)
  } else {
    // Exponential penalty for high movement
    return Math.min(1, Math.pow(movementLevel / threshold - 1, 0.5))
  }
}

/**
 * Calculate gaze stability score
 * 
 * Based on percentage of time looking at screen
 * Includes penalties for frequent looking away
 */
export function calculateGazeStability(
  onTargetFrames: number, 
  totalFrames: number, 
  distractionEvents: number
): number {
  if (totalFrames === 0) return 1
  
  const baseStability = onTargetFrames / totalFrames
  
  // Apply penalty for distraction events
  const distractionPenalty = Math.min(0.3, distractionEvents * 0.05)
  
  return Math.max(0, baseStability - distractionPenalty)
}

/**
 * Analyze blink patterns for focus indicators
 * 
 * Returns metrics about blink frequency and patterns
 */
export function analyzeBlinkPatterns(blinkTimes: number[]): {
  rate: number
  regularity: number
  fatigueIndicator: number
} {
  if (blinkTimes.length < 2) {
    return { rate: 15, regularity: 1, fatigueIndicator: 0 }
  }
  
  // Calculate blink rate (per minute)
  const timeSpan = (blinkTimes[blinkTimes.length - 1] - blinkTimes[0]) / 1000 / 60
  const rate = blinkTimes.length / timeSpan
  
  // Calculate blink interval regularity
  const intervals: number[] = []
  for (let i = 1; i < blinkTimes.length; i++) {
    intervals.push(blinkTimes[i] - blinkTimes[i - 1])
  }
  
  const avgInterval = intervals.reduce((sum, interval) => sum + interval, 0) / intervals.length
  const variance = intervals.reduce((sum, interval) => sum + Math.pow(interval - avgInterval, 2), 0) / intervals.length
  const regularity = 1 / (1 + Math.sqrt(variance) / avgInterval)
  
  // Fatigue indicator (very low blink rate or very irregular patterns)
  let fatigueIndicator = 0
  if (rate < 8) {
    fatigueIndicator = (8 - rate) / 8
  } else if (regularity < 0.3) {
    fatigueIndicator = (0.3 - regularity) / 0.3
  }
  
  return { rate, regularity, fatigueIndicator }
}

/**
 * Calculate posture score from pose landmarks
 * 
 * Analyzes head position and shoulder alignment
 */
export function calculatePostureScore(
  headPose: { yaw: number, pitch: number, roll: number },
  shoulderAngle?: number
): number {
  let score = 1.0
  
  // Head position penalties
  // Excessive looking up/down reduces score
  if (Math.abs(headPose.pitch) > 15) {
    score -= Math.min(0.3, Math.abs(headPose.pitch - 15) / 30)
  }
  
  // Excessive head tilt reduces score
  if (Math.abs(headPose.roll) > 10) {
    score -= Math.min(0.2, Math.abs(headPose.roll - 10) / 20)
  }
  
  // Shoulder alignment (if available)
  if (shoulderAngle !== undefined && Math.abs(shoulderAngle) > 5) {
    score -= Math.min(0.2, Math.abs(shoulderAngle - 5) / 15)
  }
  
  return Math.max(0, score)
}

/**
 * Calculate engagement score based on multiple factors
 * 
 * Combines gaze direction, facial expression, and session continuity
 */
export function calculateEngagementScore(
  isLookingAtScreen: boolean,
  sessionContinuity: number,
  facialEngagement?: number
): number {
  let score = 0
  
  // Base score from gaze direction
  score += isLookingAtScreen ? 0.5 : 0
  
  // Session continuity (percentage of time face is detected)
  score += sessionContinuity * 0.3
  
  // Facial engagement (facial expression analysis - placeholder)
  if (facialEngagement !== undefined) {
    score += facialEngagement * 0.2
  } else {
    score += 0.2 // Default when not available
  }
  
  return Math.max(0, Math.min(1, score))
}

/**
 * Get focus score category and color
 */
export function getFocusCategory(score: number): {
  category: string
  color: string
  description: string
} {
  if (score >= 80) {
    return {
      category: 'Excellent',
      color: '#10b981',
      description: 'Outstanding focus and attention'
    }
  } else if (score >= 70) {
    return {
      category: 'Good',
      color: '#34d399',
      description: 'Good focus with minor distractions'
    }
  } else if (score >= 50) {
    return {
      category: 'Fair',
      color: '#fbbf24',
      description: 'Moderate focus, some improvement needed'
    }
  } else if (score >= 30) {
    return {
      category: 'Poor',
      color: '#fb7185',
      description: 'Low focus, significant distractions'
    }
  } else {
    return {
      category: 'Very Poor',
      color: '#ef4444',
      description: 'Very low focus, needs immediate attention'
    }
  }
}

/**
 * Generate focus improvement suggestions
 */
export function getFocusRecommendations(metrics: FocusMetrics): string[] {
  const recommendations: string[] = []
  
  if (metrics.gazeStability < 0.7) {
    recommendations.push('Try to maintain focus on your screen and minimize looking away')
  }
  
  if (metrics.blinkRate < 10) {
    recommendations.push('Take regular breaks to rest your eyes and reduce eye strain')
  } else if (metrics.blinkRate > 25) {
    recommendations.push('Try to relax and reduce stress - consider brief meditation')
  }
  
  if (metrics.movementLevel > 0.05) {
    recommendations.push('Try to sit still and maintain good posture')
  }
  
  if (metrics.postureScore < 0.7) {
    recommendations.push('Adjust your seating position for better posture')
  }
  
  if (metrics.engagementScore < 0.6) {
    recommendations.push('Take a short break and return when you feel more alert')
  }
  
  if (recommendations.length === 0) {
    recommendations.push('Great job! Keep maintaining your excellent focus')
  }
  
  return recommendations
}
