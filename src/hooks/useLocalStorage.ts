'use client'

import { useState, useCallback } from 'react'

/**
 * LocalStorage Hook
 * 
 * Provides type-safe localStorage operations with JSON serialization
 * Handles errors gracefully and provides loading states
 */
export function useLocalStorage<T>(key: string, initialValue: T) {
  // State to store our value
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      // Get from local storage by key
      if (typeof window !== 'undefined') {
        const item = window.localStorage.getItem(key)
        return item ? JSON.parse(item) : initialValue
      }
      return initialValue
    } catch (error) {
      console.error(`Error reading localStorage key "${key}":`, error)
      return initialValue
    }
  })

  // Return a wrapped version of useState's setter function that persists the new value to localStorage
  const setValue = useCallback((value: T | ((val: T) => T)) => {
    try {
      // Allow value to be a function so we have the same API as useState
      const valueToStore = value instanceof Function ? value(storedValue) : value
      
      // Save state
      setStoredValue(valueToStore)
      
      // Save to local storage
      if (typeof window !== 'undefined') {
        window.localStorage.setItem(key, JSON.stringify(valueToStore))
      }
    } catch (error) {
      console.error(`Error setting localStorage key "${key}":`, error)
    }
  }, [key, storedValue])

  // Remove item from localStorage
  const removeValue = useCallback(() => {
    try {
      setStoredValue(initialValue)
      if (typeof window !== 'undefined') {
        window.localStorage.removeItem(key)
      }
    } catch (error) {
      console.error(`Error removing localStorage key "${key}":`, error)
    }
  }, [key, initialValue])

  return [storedValue, setValue, removeValue] as const
}

/**
 * Session Storage Hook
 * 
 * Similar to useLocalStorage but uses sessionStorage (cleared when tab closes)
 */
export function useSessionStorage<T>(key: string, initialValue: T) {
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      if (typeof window !== 'undefined') {
        const item = window.sessionStorage.getItem(key)
        return item ? JSON.parse(item) : initialValue
      }
      return initialValue
    } catch (error) {
      console.error(`Error reading sessionStorage key "${key}":`, error)
      return initialValue
    }
  })

  const setValue = useCallback((value: T | ((val: T) => T)) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value
      setStoredValue(valueToStore)
      
      if (typeof window !== 'undefined') {
        window.sessionStorage.setItem(key, JSON.stringify(valueToStore))
      }
    } catch (error) {
      console.error(`Error setting sessionStorage key "${key}":`, error)
    }
  }, [key, storedValue])

  const removeValue = useCallback(() => {
    try {
      setStoredValue(initialValue)
      if (typeof window !== 'undefined') {
        window.sessionStorage.removeItem(key)
      }
    } catch (error) {
      console.error(`Error removing sessionStorage key "${key}":`, error)
    }
  }, [key, initialValue])

  return [storedValue, setValue, removeValue] as const
}

/**
 * Persistent Settings Hook
 * 
 * Manages user preferences and app settings with localStorage
 */
interface AppSettings {
  theme: 'dark' | 'light'
  notifications: boolean
  pomodoroSettings: {
    focusTime: number
    shortBreakTime: number
    longBreakTime: number
    cyclesUntilLongBreak: number
  }
  privacySettings: {
    saveAnalytics: boolean
    shareAnonymousData: boolean
  }
  calibrationData: {
    earThreshold: number
    movementSensitivity: number
    gazeCalibrated: boolean
  }
}

const defaultSettings: AppSettings = {
  theme: 'dark',
  notifications: true,
  pomodoroSettings: {
    focusTime: 25,
    shortBreakTime: 5,
    longBreakTime: 15,
    cyclesUntilLongBreak: 4
  },
  privacySettings: {
    saveAnalytics: true,
    shareAnonymousData: false
  },
  calibrationData: {
    earThreshold: 0.25,
    movementSensitivity: 0.02,
    gazeCalibrated: false
  }
}

export function useAppSettings() {
  const [settings, setSettings, removeSettings] = useLocalStorage<AppSettings>('studybuddy_settings', defaultSettings)

  const updatePomodoroSettings = useCallback((newSettings: Partial<AppSettings['pomodoroSettings']>) => {
    setSettings(prev => ({
      ...prev,
      pomodoroSettings: {
        ...prev.pomodoroSettings,
        ...newSettings
      }
    }))
  }, [setSettings])

  const updatePrivacySettings = useCallback((newSettings: Partial<AppSettings['privacySettings']>) => {
    setSettings(prev => ({
      ...prev,
      privacySettings: {
        ...prev.privacySettings,
        ...newSettings
      }
    }))
  }, [setSettings])

  const updateCalibrationData = useCallback((newData: Partial<AppSettings['calibrationData']>) => {
    setSettings(prev => ({
      ...prev,
      calibrationData: {
        ...prev.calibrationData,
        ...newData
      }
    }))
  }, [setSettings])

  const resetToDefaults = useCallback(() => {
    setSettings(defaultSettings)
  }, [setSettings])

  return {
    settings,
    updatePomodoroSettings,
    updatePrivacySettings,
    updateCalibrationData,
    resetToDefaults,
    removeSettings
  }
}

/**
 * Export/Import Hook for Data Management
 */
export function useDataManagement() {
  const exportData = useCallback(() => {
    try {
      const data = {
        sessions: localStorage.getItem('focuslens_sessions'),
        settings: localStorage.getItem('studybuddy_settings'),
        exportDate: new Date().toISOString(),
        version: '1.0'
      }

      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
      const url = URL.createObjectURL(blob)
      
      const link = document.createElement('a')
      link.href = url
      link.download = `studybuddy-backup-${new Date().toISOString().split('T')[0]}.json`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      
      URL.revokeObjectURL(url)
      return true
    } catch (error) {
      console.error('Error exporting data:', error)
      return false
    }
  }, [])

  const importData = useCallback((file: File): Promise<boolean> => {
    return new Promise((resolve) => {
      try {
        const reader = new FileReader()
        reader.onload = (e) => {
          try {
            const result = e.target?.result
            if (typeof result === 'string') {
              const data = JSON.parse(result)
              
              if (data.sessions) {
                localStorage.setItem('focuslens_sessions', data.sessions)
              }
              if (data.settings) {
                localStorage.setItem('studybuddy_settings', data.settings)
              }
              
              // Reload page to apply imported data
              window.location.reload()
              resolve(true)
            }
          } catch (error) {
            console.error('Error parsing imported data:', error)
            resolve(false)
          }
        }
        
        reader.onerror = () => {
          console.error('Error reading file')
          resolve(false)
        }
        
        reader.readAsText(file)
      } catch (error) {
        console.error('Error importing data:', error)
        resolve(false)
      }
    })
  }, [])

  const clearAllData = useCallback(() => {
    try {
      localStorage.removeItem('focuslens_sessions')
      localStorage.removeItem('studybuddy_settings')
      return true
    } catch (error) {
      console.error('Error clearing data:', error)
      return false
    }
  }, [])

  return {
    exportData,
    importData,
    clearAllData
  }
}
