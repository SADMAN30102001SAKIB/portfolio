'use client'

import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import type { Project } from '@/types'
import { ProjectLinks } from './PortfolioArchive'

const art = [
  ['#29234a', '#c6fb58', '#a59af3', 'LOGIC / 01'],
  ['#e5ddff', '#34285d', '#704fe8', 'CODE / 02'],
  ['#f8cf86', '#2d251c', '#ad572e', 'LAYOUT / 03'],
  ['#b8e8ec', '#173943', '#3d8186', 'VISION / 04'],
  ['#212b25', '#d8f598', '#6ba66f', 'SYSTEM / 05'],
  ['#f1bcba', '#421e32', '#a24e67', 'RECORDS / 06'],
  ['#342b48', '#fff4a9', '#a89af0', 'ARCADE / 07'],
  ['#f6f0d4', '#3c4928', '#879850', 'MATH / 08'],
]
const format = (n: number) => String(n).padStart(2, '0')

function ProjectArtwork({ index }: { index: number }) {
  const [base, ink, accent, label] = art[index]
  return <svg className="project-art" aria-hidden="true" viewBox="0 0 440 235" preserveAspectRatio="xMidYMid slice">
    <rect width="440" height="235" fill={base} />
    <path d="M0 45h440M0 91h440M0 137h440M0 183h440M44 0v235M88 0v235M132 0v235M176 0v235M220 0v235M264 0v235M308 0v235M352 0v235M396 0v235" stroke={ink} opacity=".15" />
    <text x="19" y="25" fill={ink} fontSize="11" fontFamily="monospace" fontWeight="bold">{label}</text>
    <text x="421" y="217" textAnchor="end" fill={ink} fontSize="10" fontFamily="monospace">PROJECT STUDY</text>
    {index === 0 && <g fill="none" stroke={ink} strokeWidth="3"><path d="M73 76h57v31h40M73 149h57v-27h40m72-8h43v46h54m-54-46V69h54" /><path d="M170 83h32a31 31 0 0 1 0 62h-32z" fill={accent} /><circle cx="248" cy="114" r="7" fill={base} />{[[65, 76], [65, 149], [350, 69], [350, 160]].map(([x, y]) => <rect key={y} x={x - 9} y={y - 9} width="18" height="18" fill={base} />)}<rect x="103" y="181" width="154" height="23" strokeWidth="1" /><text x="112" y="197" fill={ink} stroke="none" fontSize="12" fontFamily="monospace">A · B → OUT</text></g>}
    {index === 1 && <g stroke={ink} strokeWidth="2"><rect x="83" y="47" width="276" height="145" rx="4" fill={ink} /><rect x="74" y="39" width="276" height="145" rx="4" fill={base} /><path d="M74 63h276M163 63v121" /><circle cx="88" cy="51" r="3" fill={accent} /><circle cx="99" cy="51" r="3" fill={accent} /><path d="M90 82h56m-56 13h42m-42 13h51m-51 13h31m78-37h67m-56 13h86m-86 13h49m-49 13h75m-86 13h38" stroke={accent} strokeWidth="6" /><rect x="254" y="151" width="77" height="20" fill={ink} /><text x="269" y="165" stroke="none" fill={base} fontFamily="monospace" fontSize="10">RUN CODE</text></g>}
    {index === 2 && <g stroke={ink} strokeWidth="2"><rect x="84" y="54" width="275" height="137" fill={ink} /><rect x="76" y="46" width="275" height="137" fill={base} /><path d="M76 70h275m-213 0v113m-46-96h30m-30 16h30m-30 16h23m-23 16h30" /><rect x="152" y="83" width="181" height="50" fill={accent} /><path d="M152 148h51v21h-51zm65 0h51v21h-51zm65 0h51v21h-51z" fill={base} /><path d="M175 104h77m-77 12h55" stroke="#fff6e4" strokeWidth="5" /><path d="m300 132 22 37 4-13 13-2z" fill={ink} /></g>}
    {index === 3 && <g stroke={ink} strokeWidth="2.5"><rect x="161" y="30" width="124" height="172" rx="13" fill={ink} /><rect x="153" y="24" width="124" height="172" rx="13" fill={base} /><path d="M193 36h44" strokeLinecap="round" /><rect x="169" y="56" width="92" height="107" fill="white" /><path d="M177 74v-10h12m52 0h12v10m0 69v12h-12m-52 0h-12v-12" fill="none" stroke={accent} /><path d="M184 82h60m-60 9h38" strokeWidth="3" />{[0, 1, 2, 3].map(r => <g key={r}>{[0, 1, 2, 3, 4].map(c => <circle key={c} cx={187 + c * 14} cy={105 + r * 10} r="2.6" fill={(r + c) % 5 === 1 ? ink : 'none'} strokeWidth="1" />)}</g>)}<path d="M112 108h201" stroke={accent} strokeDasharray="6 4" /></g>}
    {index === 4 && <g stroke={ink} strokeWidth="2" fill={base}><path d="M111 118h61m79 0h82m-120-37v-27m0 137v-38" strokeDasharray="4 4" /><rect x="171" y="81" width="84" height="74" rx="6" fill={accent} /><rect x="77" y="95" width="55" height="46" rx="5" /><rect x="305" y="95" width="55" height="46" rx="5" /><rect x="185" y="32" width="56" height="24" rx="5" /><rect x="185" y="178" width="56" height="25" rx="5" /><path d="M189 103h48m-48 12h48m-48 12h48m-48 12h48" /><path d="M90 108h27v18H90zm227 0h28v18h-28z" /></g>}
    {index === 5 && <g stroke={ink} strokeWidth="2"><rect x="84" y="53" width="279" height="139" fill={ink} /><rect x="76" y="46" width="279" height="139" fill={base} /><path d="M76 70h279m-197 0v115m-68-94h50m-50 15h37m-37 15h44" /><rect x="174" y="84" width="165" height="24" fill={accent} /><path d="M174 118h165v49H174zm0 15h165m-165 16h165m-126-31v49m72-49v49" fill="none" /></g>}
    {index === 6 && <g fill={ink}><rect x="89" y="43" width="263" height="142" fill="none" stroke={accent} strokeWidth="2" /><path d="M120 146h115v-34h-57V79h23v12h57v78H120z" /><rect x="302" y="87" width="15" height="15" fill={accent} /><rect x="282" y="147" width="8" height="8" /><text x="105" y="63" fontSize="10" fontFamily="monospace">P1</text><text x="334" y="63" fontSize="10" fontFamily="monospace">P2</text></g>}
    {index === 7 && <g stroke={ink} fill="none"><rect x="80" y="40" width="279" height="147" strokeWidth="2" fill={base} /><path d="M96 148h247M130 62v111m43-100v95m43-95v95m43-95v95m43-95v95m-202-62h236m-236-30h236" opacity=".36" /><path d="M100 145c62 6 61-62 104-62 44 0 39 59 82 59 23 0 34-17 55-45" stroke={accent} strokeWidth="4" /><circle cx="203" cy="83" r="5" fill={ink} /><text x="145" y="67" fill={ink} stroke="none" fontFamily="monospace" fontSize="12">dy / dx</text></g>}
  </svg>
}

export function ProjectRail({ projects }: { projects: Project[] }) {
  const rail = useRef<HTMLDivElement>(null)
  const sticky = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const meter = useRef<HTMLDivElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const [index, setIndex] = useState(0)
  const [current, setCurrent] = useState<Project | null>(null)
  const steps = useRef({ head: 0, max: 0, offsets: [] as number[] })
  const [wide, setWide] = useState(false)

  useEffect(() => {
    const media = matchMedia('(min-width: 901px) and (min-height: 560px) and (prefers-reduced-motion: no-preference)')
    const section = rail.current!
    const pin = sticky.current!
    const row = track.current!
    const canPin = () => media.matches && document.documentElement.dataset.motion !== 'off'
    let frame = 0
    let previousTime = 0
    let shown = 0
    let displayedIndex = -1

    function render(position: number) {
      const progress = position / (steps.current.max || 1)
      row.style.transform = `translate3d(${-position}px,0,0)`
      meter.current?.style.setProperty('--rail-progress', String(progress))
      const next = Math.round(progress * (steps.current.offsets.length - 1))
      if (next !== displayedIndex) {
        displayedIndex = next
        setIndex(next)
      }
    }
    function paint(time: number) {
      frame = 0
      if (!canPin()) return
      const position = Math.max(0, Math.min(steps.current.max, -section.getBoundingClientRect().top + steps.current.head))
      const elapsed = previousTime && time - previousTime < 45 ? time - previousTime : 16.7
      previousTime = time
      if (Math.abs(position - shown) <= .6 || row.contains(document.activeElement) && document.activeElement?.matches(':focus-visible')) {
        shown = position
      } else {
        shown += (position - shown) * (1 - Math.exp(-elapsed / 55))
        frame = requestAnimationFrame(paint)
      }
      render(shown)
    }
    function measure() {
      setWide(canPin())
      if (!canPin()) {
        section.removeAttribute('data-pinned'); section.style.height = ''; row.style.transform = ''
        return
      }
      section.dataset.pinned = ''
      const head = parseFloat(getComputedStyle(pin).top)
      const max = Math.max(0, row.scrollWidth - row.clientWidth)
      const offsets = Array.from(row.querySelectorAll('.project-card'), (_, i) => max * i / Math.max(1, projects.length - 1))
      steps.current = { head, max, offsets }
      section.style.height = `${pin.offsetHeight + max}px`
      shown = Math.max(0, Math.min(max, -section.getBoundingClientRect().top + head))
      render(shown)
    }
    const queue = () => { if (!frame) frame = requestAnimationFrame(paint) }
    const resize = new ResizeObserver(measure)
    resize.observe(pin)
    resize.observe(row)
    measure()
    media.addEventListener('change', measure)
    window.addEventListener('scroll', queue, { passive: true })
    window.addEventListener('portfolio-motion', measure)
    return () => {
      resize.disconnect()
      cancelAnimationFrame(frame)
      media.removeEventListener('change', measure)
      window.removeEventListener('scroll', queue)
      window.removeEventListener('portfolio-motion', measure)
    }
  }, [projects.length])

  function goTo(i: number, jump = false) {
    const { head, offsets } = steps.current
    if (!rail.current || offsets[i] === undefined) return
    if (track.current?.parentElement) track.current.parentElement.scrollLeft = 0
    if (track.current) track.current.scrollLeft = 0
    window.scrollTo({ top: rail.current.getBoundingClientRect().top + scrollY - head + offsets[i], behavior: jump ? 'instant' : 'smooth' })
  }

  useEffect(() => {
    if (current && !dialog.current?.open) dialog.current?.showModal()
  }, [current])

  return <>
    <div className="rail" ref={rail}>
      <div ref={sticky} className="rail-sticky">
        <div className="rail-track" ref={track}>
          <div className="rail-intro">
            <p className="section-marker"><span>[03]</span>Selected work</p>
            <h2 className="display">Things I’ve built.</h2>
            <p>Eight projects across web, mobile, desktop, and the systems that power them.</p>
            <a className="text-link" href="#archive">Skip to all projects <ArrowUpRight size={15} /></a>
            <p className="rail-counter" aria-hidden="true"><b>{format(index + 1)}</b> / {format(projects.length)}</p>
          </div>
          {projects.map((project, i) => <article className="project-card" key={project.id} onFocusCapture={event => {
            const r = event.currentTarget.getBoundingClientRect()
            if (wide && (r.left < 0 || r.right > innerWidth) && !event.currentTarget.matches(':hover') && rail.current) {
              const visibleAt = Math.max(0, Math.min(steps.current.max, event.currentTarget.offsetLeft - 45))
              if (track.current) track.current.scrollLeft = 0
              window.scrollTo({ top: rail.current.getBoundingClientRect().top + scrollY - steps.current.head + visibleAt, behavior: 'instant' })
            }
          }}>
            <ProjectArtwork index={i} />
            <div className="project-body">
              <p className="eyebrow">{format(i + 1)} / {project.category}</p><h3>{project.title}</h3>
              <p>{project.description}</p><div className="tags">{project.technologies.slice(0, 4).map(tech => <span key={tech}>{tech}</span>)}</div>
              <button className="text-link" type="button" onClick={() => setCurrent(project)} aria-label={`View project: ${project.title}`}>View project <ArrowUpRight size={16} /></button>
            </div>
          </article>)}
        </div>
        <div className="rail-controls" ref={meter}>
          <span className="rail-progress" aria-hidden="true" />
          <button className="icon-button" type="button" aria-label="Previous project" disabled={index === 0} onClick={() => goTo(index - 1)}><ArrowLeft size={18} /></button>
          <p aria-label={`Project ${index + 1} of ${projects.length}`}>{format(index + 1)} / {format(projects.length)}</p>
          <button className="icon-button" type="button" aria-label="Next project" disabled={index === projects.length - 1} onClick={() => goTo(index + 1)}><ArrowRight size={18} /></button>
        </div>
      </div>
    </div>
    <dialog ref={dialog} className="site-dialog project-dialog" aria-labelledby="project-dialog-title" onClose={() => setCurrent(null)} onClick={event => { if (event.target === event.currentTarget) dialog.current?.close() }}>
      {current && <div className="dialog-content">
        <div className="dialog-top"><p className="eyebrow">{current.category} / {current.status}</p><form method="dialog"><button className="icon-button" aria-label="Close project"><X size={21} /></button></form></div>
        <h2 id="project-dialog-title">{current.title}</h2>
        <p>{current.fullDescription}</p>
        <ul>{current.highlights.map(highlight => <li key={highlight}>{highlight}</li>)}</ul>
        <div className="tags">{current.technologies.map(tech => <span key={tech}>{tech}</span>)}</div>
        <ProjectLinks project={current} />
      </div>}
    </dialog>
  </>
}
