import { create } from 'zustand'
import { persist } from 'zustand/middleware'

/**
 * Session Data Interface
 * 
 * Defines the structure for storing study session data
 */
export interface SessionData {
  id: string
  date: string
  duration: number // in seconds
  avgFocus: number // 0-100
  distractions: number
  blinkRate: number // blinks per minute
  timeline: Array<{
    timestamp: number
    focusScore: number
    blink: boolean
    lookingAway: boolean
    movement: number
  }>
}

/**
 * Session Store Interface
 * 
 * Defines the store structure and methods
 */
interface SessionStore {
  sessions: SessionData[]
  currentSession: SessionData | null
  
  // Session management
  createSession: () => SessionData
  saveSession: (session: SessionData) => void
  getLastSession: () => SessionData | null
  deleteSession: (id: string) => void
  
  // Analytics methods
  getWeeklyStats: () => {
    dailyAverages: number[]
    totalSessions: number
    totalDuration: number
    avgFocusScore: number
  }
  
  getBestWorstSessions: () => {
    best: SessionData | null
    worst: SessionData | null
  }
  
  getStreakData: () => {
    currentStreak: number
    longestStreak: number
  }
  
  // Timeline data
  addTimelinePoint: (sessionId: string, point: {
    timestamp: number
    focusScore: number
    blink: boolean
    lookingAway: boolean
    movement: number
  }) => void
}

/**
 * Zustand Store for Session Management
 * 
 * Uses localStorage persistence to maintain data across sessions
 */
export const useSessionStore = create<SessionStore>()(
  persist(
    (set, get) => ({
      sessions: [],
      currentSession: null,

      createSession: () => {
        const session: SessionData = {
          id: Date.now().toString(),
          date: new Date().toISOString(),
          duration: 0,
          avgFocus: 0,
          distractions: 0,
          blinkRate: 0,
          timeline: []
        }
        
        set({ currentSession: session })
        return session
      },

      saveSession: (session: SessionData) => {
        set((state) => ({
          sessions: [...state.sessions, session],
          currentSession: null
        }))
      },

      getLastSession: () => {
        const { sessions } = get()
        return sessions.length > 0 ? sessions[sessions.length - 1] : null
      },

      deleteSession: (id: string) => {
        set((state) => ({
          sessions: state.sessions.filter(session => session.id !== id)
        }))
      },

      addTimelinePoint: (sessionId: string, point) => {
        set((state) => {
          if (state.currentSession && state.currentSession.id === sessionId) {
            return {
              currentSession: {
                ...state.currentSession,
                timeline: [...state.currentSession.timeline, point]
              }
            }
          }
          return state
        })
      },

      getWeeklyStats: () => {
        const { sessions } = get()
        const now = new Date()
        const weekStart = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)
        
        const weekSessions = sessions.filter(session => 
          new Date(session.date) >= weekStart
        )

        // Calculate daily averages
        const dailyData = Array(7).fill(null).map((_, index) => {
          const dayStart = new Date(weekStart.getTime() + index * 24 * 60 * 60 * 1000)
          const dayEnd = new Date(dayStart.getTime() + 24 * 60 * 60 * 1000)
          
          const daySessions = weekSessions.filter(session => {
            const sessionDate = new Date(session.date)
            return sessionDate >= dayStart && sessionDate < dayEnd
          })

          return daySessions.length > 0 
            ? daySessions.reduce((sum, session) => sum + session.avgFocus, 0) / daySessions.length
            : 0
        })

        return {
          dailyAverages: dailyData,
          totalSessions: weekSessions.length,
          totalDuration: weekSessions.reduce((sum, session) => sum + session.duration, 0),
          avgFocusScore: weekSessions.length > 0 
            ? weekSessions.reduce((sum, session) => sum + session.avgFocus, 0) / weekSessions.length
            : 0
        }
      },

      getBestWorstSessions: () => {
        const { sessions } = get()
        if (sessions.length === 0) return { best: null, worst: null }

        const best = sessions.reduce((max, session) => 
          session.avgFocus > max.avgFocus ? session : max
        )
        
        const worst = sessions.reduce((min, session) => 
          session.avgFocus < min.avgFocus ? session : min
        )

        return { best, worst }
      },

      getStreakData: () => {
        const { sessions } = get()
        if (sessions.length === 0) return { currentStreak: 0, longestStreak: 0 }

        // Sort sessions by date
        const sortedSessions = [...sessions].sort((a, b) => 
          new Date(b.date).getTime() - new Date(a.date).getTime()
        )

        // Calculate current streak
        let currentStreak = 0
        let longestStreak = 0
        let tempStreak = 0
        
        const today = new Date()
        today.setHours(0, 0, 0, 0)
        
        // Get unique study days
        const studyDays = Array.from(new Set(
          sortedSessions.map(session => {
            const date = new Date(session.date)
            date.setHours(0, 0, 0, 0)
            return date.getTime()
          })
        )).sort((a, b) => b - a)

        // Calculate current streak from today backwards
        let checkDate = today.getTime()
        for (const studyDay of studyDays) {
          if (studyDay === checkDate || studyDay === checkDate - 24 * 60 * 60 * 1000) {
            currentStreak++
            checkDate = studyDay - 24 * 60 * 60 * 1000
          } else {
            break
          }
        }

        // Calculate longest streak
        for (let i = 0; i < studyDays.length; i++) {
          tempStreak = 1
          for (let j = i + 1; j < studyDays.length; j++) {
            if (studyDays[j] === studyDays[j-1] - 24 * 60 * 60 * 1000) {
              tempStreak++
            } else {
              break
            }
          }
          longestStreak = Math.max(longestStreak, tempStreak)
        }

        return { currentStreak, longestStreak }
      }
    }),
    {
      name: 'focuslens_sessions',
      partialize: (state) => ({ sessions: state.sessions }),
    }
  )
)
