import { useEffect, useRef, useState } from 'react'

const OPTIONS = { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }

/* True once the element has scrolled into view (fires once). */
export function useInView() {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el || inView) return
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setInView(true); io.disconnect() }
    }, OPTIONS)
    io.observe(el)
    return () => io.disconnect()
  }, [inView])

  return [ref, inView]
}
