'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, BarElement, Title, Tooltip, Legend } from 'chart.js'
import { Line, Bar } from 'react-chartjs-2'
import { useSessionStore } from '@/store/sessionStore'
import Header from '@/components/Header'

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend
)

/**
 * Analytics Dashboard Page
 * 
 * Displays comprehensive analytics including:
 * - Weekly focus trends
 * - Session performance comparisons
 * - Study streaks
 * - Time-based heatmaps
 */
export default function AnalyticsPage() {
  const { sessions, getWeeklyStats, getBestWorstSessions, getStreakData } = useSessionStore()
  const [weeklyStats, setWeeklyStats] = useState<any>(null)
  const [bestWorstSessions, setBestWorstSessions] = useState<any>(null)
  const [streakData, setStreakData] = useState<any>(null)

  useEffect(() => {
    // Load analytics data
    setWeeklyStats(getWeeklyStats())
    setBestWorstSessions(getBestWorstSessions())
    setStreakData(getStreakData())
  }, [getWeeklyStats, getBestWorstSessions, getStreakData])

  // Weekly focus trend chart data
  const weeklyChartData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        label: 'Average Focus Score',
        data: weeklyStats?.dailyAverages || [0, 0, 0, 0, 0, 0, 0],
        borderColor: '#6d6dff',
        backgroundColor: '#6d6dff20',
        fill: true,
        tension: 0.4,
      },
    ],
  }

  // Best vs Worst sessions comparison
  const sessionComparisonData = {
    labels: ['Best Session', 'Worst Session'],
    datasets: [
      {
        label: 'Focus Score',
        data: [
          bestWorstSessions?.best?.avgFocus || 0,
          bestWorstSessions?.worst?.avgFocus || 0
        ],
        backgroundColor: ['#10b981', '#ef4444'],
        borderColor: ['#059669', '#dc2626'],
        borderWidth: 2,
      },
    ],
  }

  // Heatmap data for time-based analysis
  const generateHeatmapData = () => {
    const heatmapGrid = Array(24).fill(null).map(() => Array(7).fill(0))
    
    sessions.forEach(session => {
      const date = new Date(session.date)
      const hour = date.getHours()
      const dayOfWeek = date.getDay()
      heatmapGrid[hour][dayOfWeek] += session.duration / 60 // Convert to minutes
    })

    return heatmapGrid
  }

  const heatmapData = generateHeatmapData()

  return (
    <div className="min-h-screen text-white">
      <Header />
      
      <div className="container mx-auto px-6 py-8">
        
        {/* Navigation */}
        <div className="mb-8">
          <Link 
            href="/" 
            className="inline-flex items-center text-primary hover:text-primary/80 transition-colors"
          >
            ← Back to Dashboard
          </Link>
        </div>

        <h1 className="text-3xl font-bold mb-8">Analytics Dashboard</h1>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="rounded-xl shadow-lg bg-slate-700/40 p-6 text-center">
            <div className="text-2xl font-bold text-primary">{sessions.length}</div>
            <div className="text-sm text-gray-300">Total Sessions</div>
          </div>
          
          <div className="rounded-xl shadow-lg bg-slate-700/40 p-6 text-center">
            <div className="text-2xl font-bold text-secondary">
              {Math.round(sessions.reduce((acc, s) => acc + s.duration, 0) / 3600)}h
            </div>
            <div className="text-sm text-gray-300">Total Study Time</div>
          </div>
          
          <div className="rounded-xl shadow-lg bg-slate-700/40 p-6 text-center">
            <div className="text-2xl font-bold text-green-400">
              {Math.round(sessions.reduce((acc, s) => acc + s.avgFocus, 0) / sessions.length) || 0}
            </div>
            <div className="text-sm text-gray-300">Avg Focus Score</div>
          </div>
          
          <div className="rounded-xl shadow-lg bg-slate-700/40 p-6 text-center">
            <div className="text-2xl font-bold text-yellow-400">{streakData?.currentStreak || 0}</div>
            <div className="text-sm text-gray-300">Day Streak</div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Weekly Trend Chart */}
          <div className="rounded-xl shadow-lg bg-slate-700/40 p-6">
            <h2 className="text-xl font-semibold mb-4">Weekly Focus Trend</h2>
            <div className="h-64">
              <Line 
                data={weeklyChartData} 
                options={{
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
                      ticks: { color: '#d1d5db' }
                    }
                  }
                }}
              />
            </div>
          </div>

          {/* Session Comparison */}
          <div className="rounded-xl shadow-lg bg-slate-700/40 p-6">
            <h2 className="text-xl font-semibold mb-4">Best vs Worst Sessions</h2>
            <div className="h-64">
              <Bar 
                data={sessionComparisonData}
                options={{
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
                      ticks: { color: '#d1d5db' }
                    }
                  }
                }}
              />
            </div>
          </div>

          {/* Study Time Heatmap */}
          <div className="rounded-xl shadow-lg bg-slate-700/40 p-6 lg:col-span-2">
            <h2 className="text-xl font-semibold mb-4">Study Time Heatmap</h2>
            <div className="grid grid-cols-8 gap-1 text-xs">
              {/* Header row */}
              <div></div>
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                <div key={day} className="text-center py-1">{day}</div>
              ))}
              
              {/* Heatmap grid */}
              {heatmapData.map((row, hour) => (
                <div key={hour} className="contents">
                  <div className="text-right pr-2 py-1">{hour}:00</div>
                  {row.map((minutes, day) => {
                    const intensity = Math.min(minutes / 60, 1) // Max 1 hour = full intensity
                    const opacity = intensity * 0.8 + 0.1
                    return (
                      <div
                        key={`${hour}-${day}`}
                        className="aspect-square rounded-sm"
                        style={{
                          backgroundColor: `rgba(109, 109, 255, ${opacity})`,
                        }}
                        title={`${minutes.toFixed(0)} minutes`}
                      />
                    )
                  })}
                </div>
              ))}
            </div>
          </div>

          {/* Recent Sessions */}
          <div className="rounded-xl shadow-lg bg-slate-700/40 p-6 lg:col-span-2">
            <h2 className="text-xl font-semibold mb-4">Recent Sessions</h2>
            <div className="space-y-3 max-h-64 overflow-y-auto">
              {sessions.slice(-10).reverse().map(session => (
                <div key={session.id} className="flex justify-between items-center p-3 bg-slate-600/40 rounded-lg">
                  <div>
                    <div className="font-semibold">
                      {new Date(session.date).toLocaleDateString()} - {Math.round(session.duration / 60)}min
                    </div>
                    <div className="text-sm text-gray-300">
                      {session.distractions} distractions • {session.blinkRate} blinks/min
                    </div>
                  </div>
                  <div className={`text-lg font-bold ${
                    session.avgFocus >= 70 ? 'text-green-400' : 
                    session.avgFocus >= 40 ? 'text-yellow-400' : 'text-red-400'
                  }`}>
                    {Math.round(session.avgFocus)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Streak Information */}
        <div className="mt-8 rounded-xl shadow-lg bg-slate-700/40 p-6 text-center">
          <h2 className="text-xl font-semibold mb-4">Study Streak</h2>
          <div className="text-4xl font-bold text-primary mb-2">
            🔥 {streakData?.currentStreak || 0}
          </div>
          <p className="text-gray-300">
            {streakData?.currentStreak > 0 
              ? `You've studied ${streakData.currentStreak} days in a row! Keep it up!`
              : 'Start a new study streak today!'
            }
          </p>
          {streakData?.longestStreak > 0 && (
            <p className="text-sm text-gray-400 mt-2">
              Your longest streak: {streakData.longestStreak} days
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
