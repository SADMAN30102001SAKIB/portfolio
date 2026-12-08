'use client'

import { useEffect, useRef } from 'react'

export default function PortraitPixels() {
  const layer = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = layer.current!
    const panel = canvas.parentElement!
    const source = panel.querySelector('img')!
    const hero = panel.closest<HTMLElement>('#home')!
    const context = canvas.getContext('2d')
    if (!context) return
    const ctx = context
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    const compact = matchMedia('(max-width: 800px)')
    let frame = 0
    let previous = ''
    const intro = !location.hash && scrollY < 20 && performance.now() < 900
    const start = performance.now() + 150

    function paint(time: number) {
      frame = 0
      const quiet = reduced.matches || document.documentElement.dataset.motion === 'off'
      if (quiet || !source.naturalWidth) {
        canvas.style.opacity = '0'
        return
      }
      const bounds = panel.getBoundingClientRect()
      if (bounds.bottom < 0 || bounds.top > innerHeight) {
        canvas.style.opacity = '0'
        return
      }
      const opening = intro ? Math.max(0, Math.min(1, (time - start) / 850)) : 1
      const leaving = compact.matches ? 0 : Math.max(0, Math.min(1, -hero.getBoundingClientRect().top / (hero.offsetHeight * .72)))
      const pixel = Math.round(Math.max(1 + 24 * (1 - opening) ** 2, 1 + 19 * leaving ** 2))
      canvas.style.opacity = pixel > 1 ? String(Math.min(1, (pixel - 1) / 2)) : '0'
      if (pixel > 1) {
        const width = Math.max(1, Math.round(panel.clientWidth / pixel))
        const height = Math.max(1, Math.round(panel.clientHeight / pixel))
        const key = `${width}:${height}`
        if (key !== previous) {
          previous = key
          canvas.width = width
          canvas.height = height
          const ratio = panel.clientWidth / Math.max(1, panel.clientHeight)
          const cropWidth = Math.min(source.naturalWidth, source.naturalHeight * ratio)
          const cropHeight = Math.min(source.naturalHeight, source.naturalWidth / ratio)
          ctx.drawImage(source, (source.naturalWidth - cropWidth) / 2, (source.naturalHeight - cropHeight) / 2, cropWidth, cropHeight, 0, 0, width, height)
        }
      }
      if (opening < 1) frame = requestAnimationFrame(paint)
    }

    const queue = () => { if (!frame) frame = requestAnimationFrame(paint) }
    const resize = new ResizeObserver(queue)
    resize.observe(panel)
    source.addEventListener('load', queue)
    window.addEventListener('scroll', queue, { passive: true })
    window.addEventListener('portfolio-motion', queue)
    reduced.addEventListener('change', queue)
    queue()
    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      source.removeEventListener('load', queue)
      window.removeEventListener('scroll', queue)
      window.removeEventListener('portfolio-motion', queue)
      reduced.removeEventListener('change', queue)
    }
  }, [])

  return <canvas className="profile-pixels" ref={layer} aria-hidden="true" />
}
