'use client'

import { createContext, useContext, useEffect, useState, useMemo } from 'react'

interface MediaPipeContextType {
  isLoaded: boolean
  error: string | null
  FaceMesh: any
  Camera: any
  Holistic: any
}

const MediaPipeContext = createContext<MediaPipeContextType>({
  isLoaded: false,
  error: null,
  FaceMesh: null,
  Camera: null,
  Holistic: null
})

export const useMediaPipe = () => useContext(MediaPipeContext)

export function MediaPipeProvider({ children }: { children: React.ReactNode }) {
  const [isLoaded, setIsLoaded] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [mediaPipeModules, setMediaPipeModules] = useState<any>({})

  useEffect(() => {
    let isMounted = true

    const loadMediaPipeFromCDN = () => {
      // MediaPipe exposes classes on the window object when loaded via CDN
      if (typeof window !== 'undefined' && (window as any).FaceMesh && (window as any).Camera) {
        if (isMounted) {
          setMediaPipeModules({
            FaceMesh: (window as any).FaceMesh,
            Camera: (window as any).Camera,
            Holistic: (window as any).Holistic
          })
          setIsLoaded(true)
        }
        return
      }

      // Load MediaPipe from CDN
      const scripts = [
        'https://cdn.jsdelivr.net/npm/@mediapipe/camera_utils/camera_utils.js',
        'https://cdn.jsdelivr.net/npm/@mediapipe/control_utils/control_utils.js',
        'https://cdn.jsdelivr.net/npm/@mediapipe/drawing_utils/drawing_utils.js',
        'https://cdn.jsdelivr.net/npm/@mediapipe/face_mesh/face_mesh.js'
      ]

      let loadedScripts = 0

      const onScriptLoad = () => {
        loadedScripts++
        if (loadedScripts === scripts.length) {
          // Check if classes are available on window
          if ((window as any).FaceMesh && (window as any).Camera) {
            if (isMounted) {
              setMediaPipeModules({
                FaceMesh: (window as any).FaceMesh,
                Camera: (window as any).Camera,
                Holistic: (window as any).Holistic
              })
              setIsLoaded(true)
            }
          } else {
            console.error('[MEDIAPIPE PROVIDER] MediaPipe classes not found on window after loading scripts')
            if (isMounted) {
              setError('Failed to load MediaPipe classes')
            }
          }
        }
      }

      const onScriptError = (e: any) => {
        console.error('[MEDIAPIPE PROVIDER] Failed to load MediaPipe script:', e)
        if (isMounted) {
          setError('Failed to load MediaPipe libraries from CDN')
        }
      }

      scripts.forEach(src => {
        const script = document.createElement('script')
        script.src = src
        script.async = true
        script.onload = onScriptLoad
        script.onerror = onScriptError
        document.head.appendChild(script)
      })
    }

    if (typeof window !== 'undefined') {
      loadMediaPipeFromCDN()
    }

    return () => {
      isMounted = false
    }
  }, [])

  const contextValue = useMemo(() => ({
    isLoaded,
    error,
    FaceMesh: mediaPipeModules.FaceMesh || null,
    Camera: mediaPipeModules.Camera || null,
    Holistic: mediaPipeModules.Holistic || null
  }), [isLoaded, error, mediaPipeModules])

  useEffect(() => {
    console.log('MediaPipe context value updated:', {
      isLoaded,
      hasFaceMesh: !!contextValue.FaceMesh,
      hasCamera: !!contextValue.Camera,
      modules: mediaPipeModules
    })
  }, [isLoaded, contextValue, mediaPipeModules])

  return (
    <MediaPipeContext.Provider value={contextValue}>
      {children}
    </MediaPipeContext.Provider>
  )
}
