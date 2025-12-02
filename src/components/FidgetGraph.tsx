'use client'

import { useEffect, useRef } from 'react'

interface FidgetGraphProps {
  data: number[]
}

/**
 * FidgetGraph Component
 * 
 * Displays a real-time line graph of head movement/fidgeting
 * Shows the last 60 seconds of movement data
 */
export default function FidgetGraph({ data }: FidgetGraphProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    drawGraph()
  }, [data])

  const drawGraph = () => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const width = canvas.width
    const height = canvas.height
    const padding = 20

    // Clear canvas
    ctx.clearRect(0, 0, width, height)

    // Draw background
    ctx.fillStyle = '#1e293b'
    ctx.fillRect(0, 0, width, height)

    // Draw grid lines
    ctx.strokeStyle = '#374151'
    ctx.lineWidth = 1

    // Horizontal grid lines
    for (let i = 0; i <= 5; i++) {
      const y = padding + (i * (height - padding * 2)) / 5
      ctx.beginPath()
      ctx.moveTo(padding, y)
      ctx.lineTo(width - padding, y)
      ctx.stroke()
    }

    // Vertical grid lines
    for (let i = 0; i <= 6; i++) {
      const x = padding + (i * (width - padding * 2)) / 6
      ctx.beginPath()
      ctx.moveTo(x, padding)
      ctx.lineTo(x, height - padding)
      ctx.stroke()
    }

    // Draw axes labels
    ctx.fillStyle = '#9ca3af'
    ctx.font = '12px Arial'
    ctx.textAlign = 'center'

    // Y-axis labels (movement intensity)
    for (let i = 0; i <= 5; i++) {
      const y = padding + (i * (height - padding * 2)) / 5
      const value = (5 - i) * 20 // 0 to 100 scale
      ctx.textAlign = 'right'
      ctx.fillText(value.toString(), padding - 5, y + 4)
    }

    // X-axis labels (time)
    for (let i = 0; i <= 6; i++) {
      const x = padding + (i * (width - padding * 2)) / 6
      const timeLabel = `${60 - (i * 10)}s`
      ctx.textAlign = 'center'
      ctx.fillText(timeLabel, x, height - 5)
    }

    // Draw data line if we have data
    if (data && data.length > 1) {
      ctx.strokeStyle = '#6d6dff'
      ctx.lineWidth = 2
      ctx.lineCap = 'round'
      ctx.lineJoin = 'round'

      const maxValue = Math.max(...data, 1) // Prevent division by zero
      const graphWidth = width - padding * 2
      const graphHeight = height - padding * 2

      ctx.beginPath()

      data.forEach((value, index) => {
        const x = padding + (index / (data.length - 1)) * graphWidth
        const y = height - padding - (value / maxValue) * graphHeight

        if (index === 0) {
          ctx.moveTo(x, y)
        } else {
          ctx.lineTo(x, y)
        }
      })

      ctx.stroke()

      // Draw data points
      ctx.fillStyle = '#6d6dff'
      data.forEach((value, index) => {
        const x = padding + (index / (data.length - 1)) * graphWidth
        const y = height - padding - (value / maxValue) * graphHeight

        ctx.beginPath()
        ctx.arc(x, y, 3, 0, 2 * Math.PI)
        ctx.fill()
      })

      // Draw current value indicator
      if (data.length > 0) {
        const currentValue = data[data.length - 1]
        const currentX = width - padding
        const currentY = height - padding - (currentValue / maxValue) * graphHeight

        // Highlight current point
        ctx.fillStyle = '#a855f7'
        ctx.beginPath()
        ctx.arc(currentX, currentY, 5, 0, 2 * Math.PI)
        ctx.fill()

        // Current value text
        ctx.fillStyle = '#ffffff'
        ctx.font = 'bold 12px Arial'
        ctx.textAlign = 'left'
        ctx.fillText(
          `Current: ${currentValue.toFixed(1)}`,
          padding,
          padding - 5
        )
      }
    } else {
      // No data message
      ctx.fillStyle = '#6b7280'
      ctx.font = '14px Arial'
      ctx.textAlign = 'center'
      ctx.fillText('No movement data yet...', width / 2, height / 2)
    }

    // Draw title
    ctx.fillStyle = '#ffffff'
    ctx.font = 'bold 14px Arial'
    ctx.textAlign = 'left'
    ctx.fillText('Movement Activity (Last 60s)', padding, 15)
  }

  return (
    <div className="w-full">
      <canvas
        ref={canvasRef}
        width={400}
        height={200}
        className="w-full h-auto bg-slate-800 rounded border border-slate-600"
      />
      
      {/* Legend */}
      <div className="mt-2 flex justify-center space-x-4 text-xs text-gray-400">
        <div className="flex items-center space-x-1">
          <div className="w-3 h-0.5 bg-primary"></div>
          <span>Movement Intensity</span>
        </div>
        <div className="flex items-center space-x-1">
          <div className="w-3 h-3 bg-secondary rounded-full"></div>
          <span>Current Value</span>
        </div>
      </div>
    </div>
  )
}
