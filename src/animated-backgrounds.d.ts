declare module 'animated-backgrounds' {
  import type { CSSProperties, ComponentType } from 'react'

  type AnimatedBackgroundProps = {
    animationName: string
    fallbackAnimation?: string
    fps?: number
    blendMode?: CSSProperties['mixBlendMode']
    style?: CSSProperties
    interactive?: boolean
    interactionConfig?: Record<string, unknown>
    theme?: string
    adaptivePerformance?: boolean
    enablePerformanceMonitoring?: boolean
  }

  export const AnimatedBackground: ComponentType<AnimatedBackgroundProps>
}
