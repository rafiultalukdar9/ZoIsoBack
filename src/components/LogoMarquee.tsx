import { useEffect, useRef, useState, type ReactNode } from 'react'

interface Props { items: ReactNode[]; className?: string; itemClassName?: string }

/** Continuous linear logo carousel (replaces the jQuery slick autoplay slider). */
export default function LogoMarquee({ items, className = '', itemClassName = '' }: Props) {
  const track = useRef<HTMLDivElement>(null)
  const [perView, setPerView] = useState(7)

  useEffect(() => {
    const update = () => {
      const w = window.innerWidth
      setPerView(w <= 480 ? 2 : w <= 768 ? 3 : w <= 992 ? 4 : 7)
    }
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  useEffect(() => {
    const el = track.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0, x = 0, last = performance.now()
    const tick = (now: number) => {
      const half = el.scrollWidth / 2
      x = (x + ((now - last) / 1000) * (half / items.length) / 3) % half
      last = now
      el.style.transform = `translate3d(${-x}px,0,0)`
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [items.length, perView])

  return (
    <div className={`${className} overflow-hidden`}>
      <div ref={track} className="flex will-change-transform" style={{ width: `${(items.length * 2 * 100) / perView}%` }}>
        {[...items, ...items].map((it, i) => (
          <div key={i} className={`${itemClassName} shrink-0 grow-0`} style={{ width: `${100 / (items.length * 2)}%` }}>{it}</div>
        ))}
      </div>
    </div>
  )
}
