'use client'

import { useEffect, useRef } from 'react'

interface FocusGaugeProps {
  score: number
}

/**
 * FocusGauge Component
 * 
 * Displays focus score as a circular speedometer gauge
 * Colors change based on score ranges:
 * - Red: 0-39
 * - Yellow: 40-69  
 * - Green: 70-100
 */
export default function FocusGauge({ score }: FocusGaugeProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    drawGauge(score)
  }, [score])

  const drawGauge = (value: number) => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const centerX = canvas.width / 2
    const centerY = canvas.height / 2
    const radius = Math.min(centerX, centerY) - 20

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height)

    // Draw background arc
    ctx.beginPath()
    ctx.arc(centerX, centerY, radius, Math.PI * 0.75, Math.PI * 2.25)
    ctx.lineWidth = 20
    ctx.strokeStyle = '#374151'
    ctx.stroke()

    // Determine color based on score
    let color = '#ef4444' // Red for low scores
    if (value >= 70) color = '#10b981' // Green for high scores
    else if (value >= 40) color = '#f59e0b' // Yellow for medium scores

    // Draw progress arc
    const startAngle = Math.PI * 0.75
    const endAngle = startAngle + (Math.PI * 1.5 * (value / 100))

    ctx.beginPath()
    ctx.arc(centerX, centerY, radius, startAngle, endAngle)
    ctx.lineWidth = 20
    ctx.strokeStyle = color
    ctx.lineCap = 'round'
    ctx.stroke()

    // Draw center circle
    ctx.beginPath()
    ctx.arc(centerX, centerY, radius - 40, 0, Math.PI * 2)
    ctx.fillStyle = '#1e293b'
    ctx.fill()

    // Draw score text
    ctx.fillStyle = '#ffffff'
    ctx.font = 'bold 36px Arial'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(Math.round(value).toString(), centerX, centerY - 10)

    // Draw "Focus Score" label
    ctx.font = '14px Arial'
    ctx.fillStyle = '#9ca3af'
    ctx.fillText('Focus Score', centerX, centerY + 25)

    // Draw tick marks and labels
    for (let i = 0; i <= 100; i += 20) {
      const angle = Math.PI * 0.75 + (Math.PI * 1.5 * (i / 100))
      const tickStartRadius = radius + 5
      const tickEndRadius = radius + 15
      
      const startX = centerX + Math.cos(angle) * tickStartRadius
      const startY = centerY + Math.sin(angle) * tickStartRadius
      const endX = centerX + Math.cos(angle) * tickEndRadius
      const endY = centerY + Math.sin(angle) * tickEndRadius

      ctx.beginPath()
      ctx.moveTo(startX, startY)
      ctx.lineTo(endX, endY)
      ctx.strokeStyle = '#6b7280'
      ctx.lineWidth = 2
      ctx.stroke()

      // Draw labels
      const labelX = centerX + Math.cos(angle) * (tickEndRadius + 15)
      const labelY = centerY + Math.sin(angle) * (tickEndRadius + 15)
      
      ctx.fillStyle = '#9ca3af'
      ctx.font = '12px Arial'
      ctx.textAlign = 'center'
      ctx.fillText(i.toString(), labelX, labelY)
    }
  }

  return (
    <div className="flex justify-center">
      <canvas
        ref={canvasRef}
        width={300}
        height={300}
        className="max-w-full h-auto"
      />
    </div>
  )
}
