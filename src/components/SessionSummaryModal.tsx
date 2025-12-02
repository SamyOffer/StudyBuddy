'use client'

import React, { useEffect, useState } from 'react'
import { Line } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js'
import { useSessionStore } from '@/store/sessionStore'

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
)

interface SessionSummaryModalProps {
  onClose: () => void
}

/**
 * SessionSummaryModal Component
 * 
 * Displays comprehensive session statistics including:
 * - Total duration and average focus score
 * - Distraction events and blink patterns
 * - Timeline chart of focus score
 * - Strongest and weakest 5-minute blocks
 */
export default function SessionSummaryModal({ onClose }: SessionSummaryModalProps) {
  const { getLastSession } = useSessionStore()
  const [session, setSession] = useState<any>(null)

  useEffect(() => {
    const lastSession = getLastSession()
    setSession(lastSession)
  }, [getLastSession])

  if (!session) {
    return null
  }

  // Process timeline data for chart
  const timelineLabels = session.timeline?.map((point: any) => {
    const elapsed = Math.floor((point.timestamp - session.timeline[0].timestamp) / 1000)
    const minutes = Math.floor(elapsed / 60)
    const seconds = elapsed % 60
    return `${minutes}:${seconds.toString().padStart(2, '0')}`
  }) || []

  const focusData = session.timeline?.map((point: any) => point.focusScore) || []

  const chartData = {
    labels: timelineLabels,
    datasets: [
      {
        label: 'Focus Score',
        data: focusData,
        borderColor: '#6d6dff',
        backgroundColor: '#6d6dff20',
        fill: true,
        tension: 0.4,
      },
    ],
  }

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 100,
        grid: { color: '#374151' },
        ticks: { color: '#d1d5db' }
      },
      x: {
        grid: { color: '#374151' },
        ticks: { 
          color: '#d1d5db',
          maxTicksLimit: 10,
          autoSkip: true,
          maxRotation: 0,
          minRotation: 0
        }
      }
    }
  }

  // Calculate strongest and weakest 5-minute blocks
  const calculateBlocks = () => {
    if (!session.timeline || session.timeline.length === 0) return { strongest: null, weakest: null }

    const sessionDuration = (session.timeline[session.timeline.length - 1].timestamp - session.timeline[0].timestamp) / 1000
    
    // If session is less than 5 minutes, don't show blocks
    if (sessionDuration < 300) return { strongest: null, weakest: null }

    const blockDuration = 300 // 5 minutes in seconds
    interface Block {
      startTime: number
      avgScore: number
      endTime: number
    }
    const blocks: Block[] = []

    for (let startTime = 0; startTime < sessionDuration; startTime += blockDuration) {
      const endTime = Math.min(startTime + blockDuration, sessionDuration)
      const blockStart = session.timeline[0].timestamp + startTime * 1000
      const blockEnd = session.timeline[0].timestamp + endTime * 1000
      
      const blockPoints = session.timeline.filter((point: any) => 
        point.timestamp >= blockStart && point.timestamp < blockEnd
      )
      
      if (blockPoints.length > 0) {
        const avgScore = blockPoints.reduce((sum: number, point: any) => sum + point.focusScore, 0) / blockPoints.length
        blocks.push({
          startTime,
          avgScore,
          endTime
        })
      }
    }

    if (blocks.length === 0) return { strongest: null, weakest: null }

    const strongest = blocks.reduce((max, block) => block.avgScore > max.avgScore ? block : max, blocks[0])
    const weakest = blocks.reduce((min, block) => block.avgScore < min.avgScore ? block : min, blocks[0])

    return { strongest, weakest }
  }

  const { strongest, weakest } = calculateBlocks()

  const formatDuration = (seconds: number) => {
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    const secs = seconds % 60

    if (hours > 0) {
      return `${hours}h ${minutes}m ${secs}s`
    } else if (minutes > 0) {
      return `${minutes}m ${secs}s`
    } else {
      return `${secs}s`
    }
  }

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${minutes}:${secs.toString().padStart(2, '0')}`
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-slate-800 rounded-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-600">
          <h2 className="text-2xl font-bold text-white">Session Summary</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors text-2xl"
          >
            ×
          </button>
        </div>

        <div className="p-6 space-y-6">
          
          {/* Overview Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-slate-700/40 rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-primary">{formatDuration(session.duration)}</div>
              <div className="text-sm text-gray-300">Session Duration</div>
            </div>
            
            <div className="bg-slate-700/40 rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-secondary">{Math.round(session.avgFocus)}</div>
              <div className="text-sm text-gray-300">Average Focus</div>
            </div>
            
            <div className="bg-slate-700/40 rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-red-400">{session.distractions}</div>
              <div className="text-sm text-gray-300">Distractions</div>
            </div>
            
            <div className="bg-slate-700/40 rounded-lg p-4 text-center">
              <div className="text-2xl font-bold text-yellow-400">{session.blinkRate}</div>
              <div className="text-sm text-gray-300">Blinks/min</div>
            </div>
          </div>

          {/* Focus Score Timeline */}
          {session.timeline && session.timeline.length > 0 && (
            <div className="bg-slate-700/40 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-white mb-4">Focus Score Over Time</h3>
              <div className="h-64">
                <Line data={chartData} options={chartOptions} />
              </div>
            </div>
          )}

          {/* Best and Worst Periods */}
          {strongest && weakest && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Strongest 5-minute block */}
              <div className="bg-slate-700/40 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-green-400 mb-4">🏆 Strongest 5-Minute Block</h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-300">Time Period:</span>
                    <span className="text-white">
                      {formatTime(strongest.startTime)} - {formatTime(strongest.startTime + 300)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-300">Average Score:</span>
                    <span className="text-green-400 font-bold">{Math.round(strongest.avgScore)}</span>
                  </div>
                </div>
              </div>

              {/* Weakest 5-minute block */}
              <div className="bg-slate-700/40 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-red-400 mb-4">⚠️ Weakest 5-Minute Block</h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-300">Time Period:</span>
                    <span className="text-white">
                      {formatTime(weakest.startTime)} - {formatTime(weakest.startTime + 300)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-300">Average Score:</span>
                    <span className="text-red-400 font-bold">{Math.round(weakest.avgScore)}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Detailed Metrics */}
          <div className="bg-slate-700/40 rounded-lg p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Detailed Analysis</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <h4 className="font-semibold text-gray-300 mb-2">Performance Breakdown</h4>
                <div className="space-y-1">
                  <div className="flex justify-between">
                    <span>Time on target:</span>
                    <span>{session.duration > 0 ? Math.round(((session.duration - Math.min(session.distractions * 3, session.duration)) / session.duration) * 100) : 0}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Peak focus score:</span>
                    <span>{focusData.length > 0 ? Math.round(Math.max(...focusData)) : 0}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Lowest focus score:</span>
                    <span>{focusData.length > 0 ? Math.round(Math.min(...focusData)) : 0}</span>
                  </div>
                </div>
              </div>
              
              <div>
                <h4 className="font-semibold text-gray-300 mb-2">Session Quality</h4>
                <div className="space-y-1">
                  <div className="flex justify-between">
                    <span>Overall rating:</span>
                    <span className={`font-semibold ${
                      session.avgFocus >= 70 ? 'text-green-400' :
                      session.avgFocus >= 40 ? 'text-yellow-400' : 'text-red-400'
                    }`}>
                      {session.avgFocus >= 70 ? 'Excellent' :
                       session.avgFocus >= 40 ? 'Good' : 'Needs Improvement'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Consistency:</span>
                    <span>
                      {focusData.length > 0 
                        ? Math.max(0, Math.round(100 - (Math.max(...focusData) - Math.min(...focusData))))
                        : 0
                      }%
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-center space-x-4">
            <button
              onClick={onClose}
              className="bg-primary hover:bg-primary/80 px-6 py-2 rounded-lg font-semibold transition-colors"
            >
              Continue Studying
            </button>
            <button
              onClick={() => {
                // Export session data (could implement CSV/JSON export here)
                console.log('Session data:', session)
                onClose()
              }}
              className="bg-slate-600 hover:bg-slate-700 px-6 py-2 rounded-lg font-semibold transition-colors"
            >
              Export Data
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
