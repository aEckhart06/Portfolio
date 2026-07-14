import { useEffect, useMemo, useRef, useState } from 'react'

const DEFAULT_THRESHOLD = Array.from({ length: 21 }, (_, i) => i * 0.05)

export function useScrollFade({ threshold = DEFAULT_THRESHOLD, rootMargin = '0px', maxTranslateY = 24 } = {}) {
  const ref = useRef(null)
  const [ratio, setRatio] = useState(0)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    const observer = new IntersectionObserver(
      ([entry]) => setRatio(entry.intersectionRatio),
      { threshold, rootMargin },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [threshold, rootMargin])

  const style = useMemo(() => ({
    opacity: ratio,
    transform: `translateY(${maxTranslateY * (1 - ratio)}px)`,
    transition: 'opacity 0.6s ease-out, transform 0.6s ease-out',
  }), [ratio, maxTranslateY])

  return { ref, style }
}
