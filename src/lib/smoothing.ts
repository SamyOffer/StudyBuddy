/**
 * Smoothing Functions for Real-time Data Processing
 * 
 * Contains various smoothing algorithms to reduce noise in sensor data
 * and provide stable, responsive focus score calculations
 */

/**
 * Exponential Moving Average (EMA)
 * 
 * Provides smooth, responsive filtering with configurable smoothing factor
 * Higher alpha = more responsive, lower alpha = more smooth
 * 
 * @param newValue - The latest measurement
 * @param previousEMA - The previous EMA value
 * @param alpha - Smoothing factor (0-1), typically 0.1-0.3 for focus tracking
 */
export function exponentialMovingAverage(
  newValue: number, 
  previousEMA: number, 
  alpha: number = 0.2
): number {
  // Clamp alpha to valid range
  alpha = Math.max(0, Math.min(1, alpha))
  
  // Handle first value case
  if (previousEMA === 0 || isNaN(previousEMA)) {
    return newValue
  }
  
  return alpha * newValue + (1 - alpha) * previousEMA
}

/**
 * Simple Moving Average (SMA)
 * 
 * Calculates average of the last N values
 * Provides good smoothing but less responsive than EMA
 */
export function simpleMovingAverage(data: number[], windowSize: number = 5): number {
  if (data.length === 0) return 0
  
  const window = data.slice(-windowSize)
  return window.reduce((sum, value) => sum + value, 0) / window.length
}

/**
 * Weighted Moving Average (WMA)
 * 
 * Gives more weight to recent values
 * Good balance between smoothing and responsiveness
 */
export function weightedMovingAverage(data: number[], weights?: number[]): number {
  if (data.length === 0) return 0
  
  // Default weights - more recent values have higher weight
  if (!weights) {
    weights = data.map((_, index) => index + 1)
  }
  
  if (weights.length !== data.length) {
    throw new Error('Data and weights arrays must have the same length')
  }
  
  let weightedSum = 0
  let totalWeight = 0
  
  for (let i = 0; i < data.length; i++) {
    weightedSum += data[i] * weights[i]
    totalWeight += weights[i]
  }
  
  return totalWeight > 0 ? weightedSum / totalWeight : 0
}

/**
 * Kalman Filter for Focus Score
 * 
 * Advanced filtering for noisy measurements
 * Provides optimal estimation for linear systems
 */
export class KalmanFilter {
  private estimate: number
  private errorEstimate: number
  private errorMeasure: number
  private errorProcess: number

  constructor(
    initialEstimate: number = 50,
    initialError: number = 1,
    measurementError: number = 1,
    processError: number = 0.01
  ) {
    this.estimate = initialEstimate
    this.errorEstimate = initialError
    this.errorMeasure = measurementError
    this.errorProcess = processError
  }

  update(measurement: number): number {
    // Prediction step
    const errorPrediction = this.errorEstimate + this.errorProcess

    // Update step
    const kalmanGain = errorPrediction / (errorPrediction + this.errorMeasure)
    this.estimate = this.estimate + kalmanGain * (measurement - this.estimate)
    this.errorEstimate = (1 - kalmanGain) * errorPrediction

    return this.estimate
  }

  reset(newEstimate: number = 50) {
    this.estimate = newEstimate
    this.errorEstimate = 1
  }
}

/**
 * Butterworth Low-Pass Filter
 * 
 * Digital implementation of analog Butterworth filter
 * Excellent for removing high-frequency noise
 */
export class ButterworthFilter {
  private x1: number = 0
  private x2: number = 0
  private y1: number = 0
  private y2: number = 0
  private a0: number
  private a1: number
  private a2: number
  private b1: number
  private b2: number

  constructor(cutoffFrequency: number = 0.1) {
    // Calculate filter coefficients
    const ita = 1.0 / Math.tan(Math.PI * cutoffFrequency)
    const q = Math.sqrt(2.0)
    
    this.b1 = 1.0 / (1.0 + q * ita + ita * ita)
    this.b2 = 2 * this.b1
    this.a1 = -(2.0 * (ita * ita - 1.0) * this.b1)
    this.a2 = -((1.0 - q * ita + ita * ita) * this.b1)
    this.a0 = 1.0
  }

  filter(input: number): number {
    const output = this.b1 * input + this.b2 * this.x1 + this.b1 * this.x2 
                   - this.a1 * this.y1 - this.a2 * this.y2

    // Shift the delay line
    this.x2 = this.x1
    this.x1 = input
    this.y2 = this.y1
    this.y1 = output

    return output
  }

  reset() {
    this.x1 = this.x2 = this.y1 = this.y2 = 0
  }
}

/**
 * Median Filter
 * 
 * Removes impulse noise and outliers
 * Good for eliminating sudden spikes in data
 */
export function medianFilter(data: number[], windowSize: number = 5): number {
  if (data.length === 0) return 0
  
  const window = data.slice(-windowSize)
  const sorted = [...window].sort((a, b) => a - b)
  
  const middle = Math.floor(sorted.length / 2)
  
  if (sorted.length % 2 === 0) {
    return (sorted[middle - 1] + sorted[middle]) / 2
  } else {
    return sorted[middle]
  }
}

/**
 * Outlier Detection and Removal
 * 
 * Detects and removes statistical outliers using IQR method
 */
export function removeOutliers(data: number[]): number[] {
  if (data.length < 4) return data
  
  const sorted = [...data].sort((a, b) => a - b)
  const q1Index = Math.floor(sorted.length * 0.25)
  const q3Index = Math.floor(sorted.length * 0.75)
  
  const q1 = sorted[q1Index]
  const q3 = sorted[q3Index]
  const iqr = q3 - q1
  
  const lowerBound = q1 - 1.5 * iqr
  const upperBound = q3 + 1.5 * iqr
  
  return data.filter(value => value >= lowerBound && value <= upperBound)
}

/**
 * Adaptive Smoothing
 * 
 * Adjusts smoothing factor based on signal variability
 * More smoothing for noisy periods, less for stable periods
 */
export class AdaptiveEMA {
  private previousValue: number = 0
  private variance: number = 0
  private baseAlpha: number

  constructor(baseAlpha: number = 0.2) {
    this.baseAlpha = baseAlpha
  }

  update(newValue: number): number {
    if (this.previousValue === 0) {
      this.previousValue = newValue
      return newValue
    }

    // Calculate local variance
    const diff = Math.abs(newValue - this.previousValue)
    this.variance = 0.9 * this.variance + 0.1 * diff

    // Adapt alpha based on variance
    // High variance = more smoothing (lower alpha)
    // Low variance = less smoothing (higher alpha)
    const adaptiveAlpha = this.baseAlpha * (1 / (1 + this.variance * 10))
    
    // Apply EMA with adaptive alpha
    const smoothed = exponentialMovingAverage(newValue, this.previousValue, adaptiveAlpha)
    this.previousValue = smoothed
    
    return smoothed
  }

  reset() {
    this.previousValue = 0
    this.variance = 0
  }
}
