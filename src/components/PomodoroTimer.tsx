'use client'

import { useState, useEffect, useRef } from 'react'

interface PomodoroTimerProps {
  isSessionActive: boolean
  onSessionComplete: () => void
}

/**
 * PomodoroTimer Component
 * 
 * Implements a full Pomodoro workflow with:
 * - 25min focus periods
 * - 5min short breaks  
 * - 15min long breaks (every 4 cycles)
 * - Configurable durations
 * - Audio notifications
 */
export default function PomodoroTimer({ isSessionActive, onSessionComplete }: PomodoroTimerProps) {
  const [timeLeft, setTimeLeft] = useState(25 * 60) // 25 minutes in seconds
  const [isRunning, setIsRunning] = useState(false)
  const [currentPhase, setCurrentPhase] = useState<'focus' | 'shortBreak' | 'longBreak'>('focus')
  const [cycleCount, setCycleCount] = useState(0)
  const [settings, setSettings] = useState({
    focusTime: 25,
    shortBreakTime: 5,
    longBreakTime: 15,
    cyclesUntilLongBreak: 4
  })
  const [showSettings, setShowSettings] = useState(false)

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  useEffect(() => {
    // Create audio element for notifications
    audioRef.current = new Audio()
    audioRef.current.src = 'data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmkeBjmR2O/HdywGKIPK9duNPAgb' // Simple beep sound
  }, [])

  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft(prev => prev - 1)
      }, 1000)
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }

    // Handle phase completion
    if (timeLeft === 0 && isRunning) {
      handlePhaseComplete()
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [isRunning, timeLeft])

  // Sync with main session state
  useEffect(() => {
    if (isSessionActive && !isRunning) {
      setIsRunning(true)
    } else if (!isSessionActive && isRunning) {
      setIsRunning(false)
    }
  }, [isSessionActive])

  const handlePhaseComplete = () => {
    // Play notification sound
    audioRef.current?.play().catch(() => {
      console.log('Audio notification blocked by browser')
    })

    if (currentPhase === 'focus') {
      const newCycleCount = cycleCount + 1
      setCycleCount(newCycleCount)
      
      if (newCycleCount % settings.cyclesUntilLongBreak === 0) {
        // Time for long break
        setCurrentPhase('longBreak')
        setTimeLeft(settings.longBreakTime * 60)
      } else {
        // Time for short break
        setCurrentPhase('shortBreak')
        setTimeLeft(settings.shortBreakTime * 60)
      }
    } else {
      // Break is over, back to focus
      setCurrentPhase('focus')
      setTimeLeft(settings.focusTime * 60)
    }

    // Notify parent component if focus session is complete
    if (currentPhase === 'focus') {
      onSessionComplete()
    }
  }

  const handleStart = () => {
    setIsRunning(true)
  }

  const handlePause = () => {
    setIsRunning(false)
  }

  const handleReset = () => {
    setIsRunning(false)
    setCurrentPhase('focus')
    setTimeLeft(settings.focusTime * 60)
    setCycleCount(0)
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  const getPhaseDisplay = () => {
    switch (currentPhase) {
      case 'focus':
        return { name: 'Focus Time', color: 'text-primary', bgColor: 'bg-primary/20' }
      case 'shortBreak':
        return { name: 'Short Break', color: 'text-yellow-400', bgColor: 'bg-yellow-400/20' }
      case 'longBreak':
        return { name: 'Long Break', color: 'text-green-400', bgColor: 'bg-green-400/20' }
    }
  }

  const phaseInfo = getPhaseDisplay()
  const progress = currentPhase === 'focus' 
    ? ((settings.focusTime * 60 - timeLeft) / (settings.focusTime * 60)) * 100
    : currentPhase === 'shortBreak'
    ? ((settings.shortBreakTime * 60 - timeLeft) / (settings.shortBreakTime * 60)) * 100
    : ((settings.longBreakTime * 60 - timeLeft) / (settings.longBreakTime * 60)) * 100

  return (
    <div className="text-center">
      <h2 className="text-xl font-semibold mb-4">Pomodoro Timer</h2>
      
      {/* Phase Indicator */}
      <div className={`inline-block px-4 py-2 rounded-full ${phaseInfo?.bgColor} ${phaseInfo?.color} font-semibold mb-4`}>
        {phaseInfo?.name}
      </div>

      {/* Timer Display */}
      <div className="text-6xl font-mono font-bold mb-4">
        {formatTime(timeLeft)}
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-gray-700 rounded-full h-2 mb-6">
        <div 
          className="bg-primary h-2 rounded-full transition-all duration-1000"
          style={{ width: `${progress}%` }}
        ></div>
      </div>

      {/* Controls */}
      <div className="flex justify-center space-x-4 mb-4">
        {!isRunning ? (
          <button
            onClick={handleStart}
            className="bg-primary hover:bg-primary/80 px-6 py-2 rounded-lg font-semibold transition-colors"
          >
            Start
          </button>
        ) : (
          <button
            onClick={handlePause}
            className="bg-yellow-500 hover:bg-yellow-600 px-6 py-2 rounded-lg font-semibold transition-colors"
          >
            Pause
          </button>
        )}
        
        <button
          onClick={handleReset}
          className="bg-gray-500 hover:bg-gray-600 px-6 py-2 rounded-lg font-semibold transition-colors"
        >
          Reset
        </button>
        
        <button
          onClick={() => setShowSettings(!showSettings)}
          className="bg-slate-600 hover:bg-slate-700 px-6 py-2 rounded-lg font-semibold transition-colors"
        >
          Settings
        </button>
      </div>

      {/* Cycle Progress */}
      <div className="text-sm text-gray-400 mb-4">
        Cycle {cycleCount + 1} • Next long break in {settings.cyclesUntilLongBreak - (cycleCount % settings.cyclesUntilLongBreak)} cycles
      </div>

      {/* Settings Panel */}
      {showSettings && (
        <div className="bg-slate-600/40 rounded-lg p-4 text-left">
          <h3 className="font-semibold mb-4">Timer Settings</h3>
          
          <div className="grid grid-cols-1 gap-4">
            <div>
              <label className="block text-sm text-gray-300 mb-1">Focus Time (minutes)</label>
              <input
                type="number"
                min="1"
                max="60"
                value={settings.focusTime}
                onChange={(e) => setSettings({...settings, focusTime: parseInt(e.target.value)})}
                className="w-full bg-slate-700 rounded px-3 py-2 text-white"
              />
            </div>
            
            <div>
              <label className="block text-sm text-gray-300 mb-1">Short Break (minutes)</label>
              <input
                type="number"
                min="1"
                max="30"
                value={settings.shortBreakTime}
                onChange={(e) => setSettings({...settings, shortBreakTime: parseInt(e.target.value)})}
                className="w-full bg-slate-700 rounded px-3 py-2 text-white"
              />
            </div>
            
            <div>
              <label className="block text-sm text-gray-300 mb-1">Long Break (minutes)</label>
              <input
                type="number"
                min="1"
                max="60"
                value={settings.longBreakTime}
                onChange={(e) => setSettings({...settings, longBreakTime: parseInt(e.target.value)})}
                className="w-full bg-slate-700 rounded px-3 py-2 text-white"
              />
            </div>
            
            <div>
              <label className="block text-sm text-gray-300 mb-1">Cycles Until Long Break</label>
              <input
                type="number"
                min="2"
                max="8"
                value={settings.cyclesUntilLongBreak}
                onChange={(e) => setSettings({...settings, cyclesUntilLongBreak: parseInt(e.target.value)})}
                className="w-full bg-slate-700 rounded px-3 py-2 text-white"
              />
            </div>
          </div>
          
          <button
            onClick={() => {
              setShowSettings(false)
              handleReset() // Reset timer with new settings
            }}
            className="mt-4 bg-primary hover:bg-primary/80 px-4 py-2 rounded font-semibold transition-colors"
          >
            Apply Settings
          </button>
        </div>
      )}
    </div>
  )
}
