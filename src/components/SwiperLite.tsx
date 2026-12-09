import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'

interface Props {
  slides: ReactNode[]
  rootClassName?: string
  wrapperClassName?: string
  slideClassName?: string
  paginationClassName?: string
  bulletClassName?: string
  activeBulletClassName?: string
  /** viewport min-width -> slides per view (mirrors the original Swiper breakpoints) */
  breakpoints?: Record<number, number>
  gap?: number
}

const DEFAULT_BREAKPOINTS = { 0: 1, 576: 2, 992: 3 }

export default function SwiperLite({ slides, rootClassName = '', wrapperClassName = '', slideClassName = '', paginationClassName = '', bulletClassName = '', activeBulletClassName = '', breakpoints = DEFAULT_BREAKPOINTS, gap = 20 }: Props) {
  const track = useRef<HTMLDivElement>(null)
  const [perView, setPerView] = useState(1)
  const [index, setIndex] = useState(0)
  const pages = Math.max(1, slides.length - perView + 1)

  useEffect(() => {
    const update = () => {
      const w = window.innerWidth
      const key = Object.keys(breakpoints).map(Number).filter((k) => k <= w).pop() ?? 0
      setPerView(breakpoints[key])
    }
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [breakpoints])

  const goTo = useCallback((i: number) => {
    const el = track.current
    if (!el) return
    const slide = el.children[0] as HTMLElement | undefined
    if (slide) el.scrollTo({ left: i * (slide.offsetWidth + gap), behavior: 'smooth' })
  }, [gap])

  const onScroll = () => {
    const el = track.current
    const slide = el?.children[0] as HTMLElement | undefined
    if (el && slide) setIndex(Math.min(pages - 1, Math.round(el.scrollLeft / (slide.offsetWidth + gap))))
  }

  return (
    <div className={`${rootClassName} relative w-full overflow-hidden`}>
      <div ref={track} onScroll={onScroll} className={`${wrapperClassName} flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden`} style={{ gap }}>
        {slides.map((s, i) => (
          <div key={i} className={`${slideClassName} shrink-0 snap-start`} style={{ width: `calc((100% - ${gap * (perView - 1)}px) / ${perView})` }}>{s}</div>
        ))}
      </div>
      {pages > 1 && (
        <div className={`${paginationClassName} flex justify-center`}>
          {Array.from({ length: pages }, (_, i) => (
            <button key={i} type="button" aria-label={`Slide ${i + 1}`} onClick={() => goTo(i)} className={`${i === index ? activeBulletClassName : bulletClassName} inline-block cursor-pointer`} />
          ))}
        </div>
      )}
    </div>
  )
}
