/**
 * Mathematical Utility Functions for Focus Tracking
 * 
 * Contains functions for:
 * - 3D distance calculations
 * - Head pose estimation from facial landmarks
 * - Eye Aspect Ratio (EAR) for blink detection
 * - Vector operations
 */

/**
 * Calculate Euclidean distance between two 2D points
 */
export function calculateDistance(point1: {x: number, y: number}, point2: {x: number, y: number}): number {
  const dx = point1.x - point2.x
  const dy = point1.y - point2.y
  return Math.sqrt(dx * dx + dy * dy)
}

/**
 * Calculate 3D distance between two 3D points
 */
export function calculateDistance3D(point1: {x: number, y: number, z: number}, point2: {x: number, y: number, z: number}): number {
  const dx = point1.x - point2.x
  const dy = point1.y - point2.y
  const dz = point1.z - point2.z
  return Math.sqrt(dx * dx + dy * dy + dz * dz)
}

/**
 * Calculate Eye Aspect Ratio (EAR) for blink detection
 * 
 * EAR = (||p2 - p6|| + ||p3 - p5||) / (2 * ||p1 - p4||)
 * 
 * Eye landmarks should be in order: [p1, p2, p3, p4, p5, p6]
 * Where p1-p4 are horizontal landmarks and p2,p3,p5,p6 are vertical
 */
export function calculateEAR(landmarks: any[], eyeIndices: number[]): number {
  if (eyeIndices.length < 6) return 0.4 // Default EAR when eye is open
  
  try {
    // Get eye landmarks
    const p1 = landmarks[eyeIndices[0]] // Left corner
    const p2 = landmarks[eyeIndices[1]] // Top left
    const p3 = landmarks[eyeIndices[2]] // Top right  
    const p4 = landmarks[eyeIndices[3]] // Right corner
    const p5 = landmarks[eyeIndices[4]] // Bottom right
    const p6 = landmarks[eyeIndices[5]] // Bottom left
    
    // Calculate vertical distances
    const vertical1 = calculateDistance(p2, p6)
    const vertical2 = calculateDistance(p3, p5)
    
    // Calculate horizontal distance
    const horizontal = calculateDistance(p1, p4)
    
    // Calculate EAR
    const ear = (vertical1 + vertical2) / (2 * horizontal)
    
    return ear
  } catch (error) {
    console.error('Error calculating EAR:', error)
    return 0.4 // Default open eye value
  }
}

/**
 * Calculate head pose (yaw, pitch, roll) from facial landmarks
 * 
 * Uses key facial points to estimate 3D head orientation
 * Returns angles in degrees
 */
export function calculateHeadPose(landmarks: any[]): {yaw: number, pitch: number, roll: number} {
  try {
    // Key landmark indices for head pose estimation
    const noseTip = landmarks[1]           // Nose tip
    const chinBottom = landmarks[175]      // Bottom of chin
    const leftMouth = landmarks[61]        // Left mouth corner
    const rightMouth = landmarks[291]      // Right mouth corner
    const leftEye = landmarks[33]          // Left eye center
    const rightEye = landmarks[362]        // Right eye center
    
    // Calculate face center
    const faceCenter = {
      x: (leftEye.x + rightEye.x) / 2,
      y: (leftEye.y + rightEye.y) / 2,
      z: (leftEye.z + rightEye.z) / 2
    }
    
    // Calculate yaw (left-right rotation) using eye-to-nose-tip vector
    const eyeCenterToNose = {
      x: noseTip.x - faceCenter.x,
      y: noseTip.y - faceCenter.y
    }
    
    const yawRadians = Math.atan2(eyeCenterToNose.x, eyeCenterToNose.y)
    const yaw = (yawRadians * 180 / Math.PI) * 2 // Scale for sensitivity
    
    // Calculate pitch (up-down rotation) using nose-to-chin vector
    const noseToChin = {
      x: chinBottom.x - noseTip.x,
      y: chinBottom.y - noseTip.y
    }
    
    const pitchRadians = Math.atan2(noseToChin.y, Math.abs(noseToChin.x))
    const pitch = (pitchRadians * 180 / Math.PI - 90) * 2 // Normalize and scale
    
    // Calculate roll (head tilt) using eye line angle
    const eyeVector = {
      x: rightEye.x - leftEye.x,
      y: rightEye.y - leftEye.y
    }
    
    const rollRadians = Math.atan2(eyeVector.y, eyeVector.x)
    const roll = rollRadians * 180 / Math.PI
    
    return {
      yaw: clampAngle(yaw),
      pitch: clampAngle(pitch),
      roll: clampAngle(roll)
    }
  } catch (error) {
    console.error('Error calculating head pose:', error)
    return { yaw: 0, pitch: 0, roll: 0 }
  }
}

/**
 * Clamp angle to reasonable range (-45 to 45 degrees)
 */
function clampAngle(angle: number): number {
  return Math.max(-45, Math.min(45, angle))
}

/**
 * Calculate angle between three points
 */
export function calculateAngle(p1: {x: number, y: number}, p2: {x: number, y: number}, p3: {x: number, y: number}): number {
  const v1 = { x: p1.x - p2.x, y: p1.y - p2.y }
  const v2 = { x: p3.x - p2.x, y: p3.y - p2.y }
  
  const dot = v1.x * v2.x + v1.y * v2.y
  const mag1 = Math.sqrt(v1.x * v1.x + v1.y * v1.y)
  const mag2 = Math.sqrt(v2.x * v2.x + v2.y * v2.y)
  
  if (mag1 === 0 || mag2 === 0) return 0
  
  const cosAngle = dot / (mag1 * mag2)
  return Math.acos(Math.max(-1, Math.min(1, cosAngle))) * 180 / Math.PI
}

/**
 * Normalize value to 0-1 range
 */
export function normalize(value: number, min: number, max: number): number {
  if (max <= min) return 0
  return Math.max(0, Math.min(1, (value - min) / (max - min)))
}

/**
 * Calculate moving average of an array
 */
export function movingAverage(data: number[], windowSize: number): number[] {
  if (data.length < windowSize) return data
  
  const result: number[] = []
  for (let i = windowSize - 1; i < data.length; i++) {
    let sum = 0
    for (let j = i - windowSize + 1; j <= i; j++) {
      sum += data[j]
    }
    result.push(sum / windowSize)
  }
  
  return result
}

/**
 * Calculate standard deviation of an array
 */
export function standardDeviation(data: number[]): number {
  if (data.length === 0) return 0
  
  const mean = data.reduce((sum, value) => sum + value, 0) / data.length
  const variance = data.reduce((sum, value) => sum + Math.pow(value - mean, 2), 0) / data.length
  
  return Math.sqrt(variance)
}

/**
 * Linear interpolation between two values
 */
export function lerp(start: number, end: number, factor: number): number {
  return start + (end - start) * factor
}
