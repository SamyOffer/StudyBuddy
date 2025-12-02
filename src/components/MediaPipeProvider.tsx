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

    const loadMediaPipe = async () => {
      try {
        console.log('Loading MediaPipe libraries...')
        
        // Load MediaPipe modules dynamically
        const [faceMeshModule, cameraModule, holisticModule] = await Promise.all([
          import('@mediapipe/face_mesh'),
          import('@mediapipe/camera_utils'), 
          import('@mediapipe/holistic')
        ])

        if (isMounted) {
          console.log('MediaPipe libraries loaded successfully!')
          console.log('faceMeshModule:', faceMeshModule)
          console.log('cameraModule:', cameraModule)
          console.log('FaceMesh:', faceMeshModule.FaceMesh)
          console.log('Camera:', cameraModule.Camera)
          
          setMediaPipeModules({
            FaceMesh: faceMeshModule.FaceMesh,
            Camera: cameraModule.Camera,
            Holistic: holisticModule.Holistic
          })
          setIsLoaded(true)
        }
      } catch (err) {
        console.error('Failed to load MediaPipe:', err)
        if (isMounted) {
          setError('Failed to load MediaPipe libraries. Please check your internet connection.')
        }
      }
    }

    // Only load in browser environment
    if (typeof window !== 'undefined') {
      loadMediaPipe()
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
