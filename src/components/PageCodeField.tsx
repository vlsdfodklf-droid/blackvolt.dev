import { useEffect, useState } from 'react'
import { AnimatedBackground } from 'animated-backgrounds'
import { useReducedMotion } from 'motion/react'

export function PageCodeField() {
  const reduceMotion = useReducedMotion()
  const [isPastHero, setIsPastHero] = useState(false)

  useEffect(() => {
    const hero = document.querySelector<HTMLElement>('.hero')
    if (!hero) return

    const update = () => {
      const threshold = window.innerHeight * 0.78
      const shouldShow = hero.getBoundingClientRect().bottom <= threshold
      setIsPastHero((current) => current === shouldShow ? current : shouldShow)
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return (
    <div className="page-code-field" aria-hidden="true">
      {!reduceMotion && isPastHero ? (
        <AnimatedBackground
          animationName="matrixRain"
          theme="presentation"
          fps={10}
          adaptivePerformance
          style={{
            position: 'fixed',
            inset: 0,
            width: '100%',
            height: '100vh',
            zIndex: 0,
            opacity: 0.17,
            filter: 'hue-rotate(100deg) saturate(0.72) brightness(0.88)',
            pointerEvents: 'none',
          }}
        />
      ) : null}
    </div>
  )
}
