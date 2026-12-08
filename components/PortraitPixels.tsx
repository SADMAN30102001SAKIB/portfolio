'use client'

import { useEffect, useRef } from 'react'

// must match the width of the inlined placeholder image in portfolio.css
const PLACEHOLDER_COLUMNS = 20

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
    const root = document.documentElement
    const intro = root.hasAttribute('data-portrait-intro') && scrollY < 20
    // the reveal starts once the cut-out has actually loaded, not on a fixed timer
    let start = 0
    // the CSS placeholder (an inlined tiny image): reuse it for the first grid so the handover is pixel-identical
    const placeholder = new Image()
    const cssImage = getComputedStyle(canvas).backgroundImage.match(/url\("?(.+?)"?\)/)?.[1]
    if (cssImage) placeholder.src = cssImage
    placeholder.onload = () => { previous = ''; queue() }   // redraw if it decoded after the first frame
    const finish = () => root.removeAttribute('data-portrait-intro')
    if (!intro) finish()

    function paint(time: number) {
      frame = 0
      const quiet = reduced.matches || document.documentElement.dataset.motion === 'off'
      if (quiet) {
        canvas.style.opacity = '0'
        source.style.opacity = ''
        finish()
        return
      }
      if (!source.complete || !source.naturalWidth) return   // the load listener calls back
      // wait for the boot loader to clear so the reveal is actually seen
      if (intro && !start && !root.hasAttribute('data-boot')) start = time + 60
      canvas.style.background = 'none'   // the canvas takes over from the CSS placeholder
      const bounds = panel.getBoundingClientRect()
      if (bounds.bottom < 0 || bounds.top > innerHeight) {
        canvas.style.opacity = '0'
        source.style.opacity = ''
        finish()
        return
      }
      const opening = intro ? (start ? Math.max(0, Math.min(1, (time - start) / 850)) : 0) : 1
      if (opening >= 1) finish()
      const leaving = compact.matches ? 0 : Math.max(0, Math.min(1, -hero.getBoundingClientRect().top / (hero.offsetHeight * .72)))
      // the intro starts on the same 20-column grid as the CSS placeholder, so the handover is seamless
      const first = source.clientWidth / PLACEHOLDER_COLUMNS
      const raw = Math.max(1 + (first - 1) * (1 - opening) ** 2, 1 + 19 * leaving ** 2)
      const pixel = raw < 1.5 ? 1 : raw   // near full size: just show the real image
      const cover = pixel > 1 ? Math.min(1, (pixel - 1) / 2) : 0
      canvas.style.opacity = String(cover)
      // never half-fade both layers (the background would show through you): the photo stays fully
      // opaque underneath once the pixel layer starts fading, and only the pixel layer fades
      source.style.opacity = cover >= 1 ? '0' : '1'
      if (pixel > 1) {
        // the canvas sits exactly over the cut-out, so draw the whole image at a lower resolution
        const width = Math.max(1, Math.round(source.clientWidth / pixel))
        const height = Math.max(1, Math.round(width * source.naturalHeight / source.naturalWidth))
        const key = `${width}:${height}`
        if (key !== previous) {
          previous = key
          canvas.width = width
          canvas.height = height
          ctx.clearRect(0, 0, width, height)
          ctx.imageSmoothingEnabled = true
          ctx.imageSmoothingQuality = 'high'   // averages like the placeholder's box downscale
          const same = width === placeholder.naturalWidth && height === placeholder.naturalHeight && placeholder.complete
          ctx.drawImage(same ? placeholder : source, 0, 0, width, height)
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
      finish()
      source.style.opacity = ''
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
