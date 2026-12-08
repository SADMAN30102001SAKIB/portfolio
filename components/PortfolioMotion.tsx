'use client'

import { ArrowUpRight, Command, Copy, Github, Linkedin, Mail, Menu, X } from 'lucide-react'
import { useEffect, useRef, useState, type CSSProperties, type FormEvent } from 'react'
import type { Contact } from '@/types'
import { keyIcons } from '@/data/keyIcons'

const links = [['about', 'About'], ['skills', 'Skills'], ['work', 'Work'], ['experience', 'Experience'], ['contact', 'Contact']]
const clamp = (n: number) => Math.max(0, Math.min(1, n))
const smooth = (n: number) => n * n * (3 - 2 * n)
const mix = (a: number, b: number, t: number) => a + (b - a) * t

export function SiteControls({ email }: { email: string }) {
  const header = useRef<HTMLElement>(null)
  const guide = useRef<HTMLDialogElement>(null)
  const menuButton = useRef<HTMLButtonElement>(null)
  const nav = useRef<HTMLElement>(null)
  const ripple = useRef<HTMLSpanElement>(null)
  const [menu, setMenu] = useState(false)
  const [active, setActive] = useState('')
  const [boot, setBoot] = useState(0)   // rendered on the server; CSS shows it only when <html data-boot> is set
  const [copyStatus, setCopyStatus] = useState('')
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    const strip = nav.current
    if (!strip) return
    function place() {
      const target = strip?.querySelector<HTMLElement>('[aria-current]')
      if (!strip) return
      strip.style.setProperty('--beacon-on', target ? '1' : '0')
      if (target) {
        strip.style.setProperty('--beacon-x', `${target.offsetLeft}px`)
        strip.style.setProperty('--beacon-width', `${target.offsetWidth}px`)
      }
    }
    const resize = new ResizeObserver(place)
    resize.observe(strip)
    place()
    return () => resize.disconnect()
  }, [active])

  function jumpCue() {
    setMenu(false)
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.dataset.motion === 'off') return
    ripple.current?.animate([
      { opacity: 0, transform: 'scaleY(.15)' },
      { opacity: .83, transform: 'scaleY(1)' , offset: .32 },
      { opacity: 0, transform: 'scaleY(.45)' },
    ], { duration: 360, easing: 'cubic-bezier(.2,.75,.28,1)' })
  }

  useEffect(() => {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    const sections = Array.from(document.querySelectorAll<HTMLElement>('[data-theme]'))
    const timeline = document.querySelector<HTMLElement>('.timeline')
    const ticker = document.querySelector('.ticker-band')
    let frame = 0
    let bootFrame = 0
    function sync() {
      const boundary = (header.current?.offsetHeight ?? 62) + 18
      const current = sections.filter(section => section.getBoundingClientRect().top <= boundary).pop() || sections[0]
      const tone = current.dataset.theme || 'light'
      if (header.current?.dataset.tone !== tone) header.current?.setAttribute('data-tone', tone)
      if (document.documentElement.dataset.scrollTheme !== tone) document.documentElement.dataset.scrollTheme = tone
      const viewed = sections.filter(section => section.getBoundingClientRect().top <= innerHeight * .42).pop() || sections[0]
      setActive(viewed.id === 'education' ? 'experience' : viewed.id === 'end' ? 'contact' : viewed.id)
      if (timeline) {
        const r = timeline.getBoundingClientRect()
        timeline.style.setProperty('--timeline-progress', String(clamp((innerHeight * .73 - r.top) / Math.max(1, r.height * .82))))
      }
    }
    const queue = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(sync) }
    addEventListener('scroll', queue, { passive: true })
    addEventListener('resize', queue)
    sync()

    const observed = document.querySelectorAll<HTMLElement>('.reveal')
    const observer = new IntersectionObserver(entries => entries.forEach(({ target, isIntersecting }) => {
      if (!isIntersecting) return
      target.classList.add('revealed')
      const count = target.querySelector<HTMLElement>('[data-count]')
      if (count && !reduced.matches && document.documentElement.dataset.motion !== 'off') {
        const end = Number(count.dataset.count)
        const started = performance.now()
        const tick = (time: number) => {
          const t = document.documentElement.dataset.motion === 'off' ? 1 : clamp((time - started) / 570)
          count.textContent = String(Math.round(end * (1 - (1 - t) ** 3)))
          if (t < 1 && count.isConnected) requestAnimationFrame(tick)
        }
        requestAnimationFrame(tick)
      }
      observer.unobserve(target)
    }), { threshold: .13 })
    observed.forEach(el => observer.observe(el))

    const tickerObserver = new IntersectionObserver(([entry]) => ticker?.classList.toggle('ticker-live', entry.isIntersecting))
    if (ticker) tickerObserver.observe(ticker)

    const root = document.documentElement
    function skipBoot() {
      cancelAnimationFrame(bootFrame)
      root.removeAttribute('data-boot')
      setBoot(-1)
    }
    const skipOnKey = (event: KeyboardEvent) => { if (event.key === 'Escape' || event.key === 'Tab') skipBoot() }
    // the head script set data-boot before first paint on a first visit; otherwise drop the hidden loader
    if (!root.hasAttribute('data-boot') || reduced.matches) skipBoot()
    else {
      const start = performance.now()
      const tick = (t: number) => {
        const value = clamp((t - start) / 545)
        const done = value >= 1 && t - start > 905
        if (done) { skipBoot(); return }
        setBoot(Math.floor((1 - (1 - value) ** 1.45) * 100))
        bootFrame = requestAnimationFrame(tick)
      }
      bootFrame = requestAnimationFrame(tick)
      addEventListener('keydown', skipOnKey)
      addEventListener('pointerdown', skipBoot, { once: true })
      addEventListener('scroll', skipBoot, { once: true, passive: true })
      reduced.addEventListener('change', skipBoot)
    }
    return () => {
      observer.disconnect()
      tickerObserver.disconnect()
      cancelAnimationFrame(bootFrame)
      cancelAnimationFrame(frame)
      removeEventListener('scroll', queue)
      removeEventListener('resize', queue)
      removeEventListener('keydown', skipOnKey)
      removeEventListener('pointerdown', skipBoot)
      removeEventListener('scroll', skipBoot)
      reduced.removeEventListener('change', skipBoot)
    }
  }, [])

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email)
      setCopyStatus('Email copied.')
    } catch {
      setCopyStatus(email)
    }
  }

  function toggleMotion() {
    const next = !paused
    document.documentElement.dataset.motion = next ? 'off' : 'on'
    setPaused(next)
    window.dispatchEvent(new Event('portfolio-motion'))
  }

  return <>
    {boot >= 0 && <div className={`boot ${boot === 100 ? 'boot-done' : ''}`} aria-hidden="true">
      <div className="boot-readout"><p>SS / PORTFOLIO OS</p><b>{String(boot).padStart(2, '0')}<small>%</small></b><span><i style={{ width: `${boot}%` }} /></span><p>{boot < 40 ? 'INITIALIZING WORKSPACE' : boot < 100 ? 'ASSEMBLING BUILD DECK' : 'WORKSPACE READY'} <small>ESC TO SKIP</small></p></div>
      <div className="boot-tiles">{Array.from({ length: 48 }, (_, i) => <i key={i} style={{ '--tile': `${(i % 8) * 11 + (i * 29 % 11) * 12}ms` } as CSSProperties} />)}</div>
    </div>}
    <a className="skip-link" href="#main">Skip to content</a>
    <header ref={header} className="site-header" data-tone="light">
      <div className="shell nav-row">
        <a className="brand" href="#home" aria-label="Sadman Sakib, home" onClick={() => setMenu(false)}>&lt;SADMAN<span>/</span>&gt;</a>
        <nav ref={nav} aria-label="Primary" className={menu ? 'nav-links menu-open' : 'nav-links'} id="primary-menu" onKeyDown={event => {
          if (event.key === 'Escape') { setMenu(false); menuButton.current?.focus() }
        }}>{links.map(([id, label]) => <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined} onClick={jumpCue}>{label}</a>)}<span className="nav-beacon" aria-hidden="true" /></nav>
        <div className="nav-actions"><a className="button button-ink" href="#contact" onClick={jumpCue}>Enquiry <ArrowUpRight size={13} /></a><a className="button button-paper" href={`mailto:${email}`}>Email</a></div>
        <button className="menu-toggle" ref={menuButton} type="button" aria-label={menu ? 'Close menu' : 'Open menu'} aria-controls="primary-menu" aria-expanded={menu} onClick={() => setMenu(!menu)}>{menu ? <X /> : <Menu />}</button>
      </div>
      <span className="nav-ripple" ref={ripple} aria-hidden="true" />
    </header>
    <div className="quick-actions">
      <a href="#contact" aria-label="Go to contact" className="quick-contact"><Mail size={20} /></a>
      <button type="button" aria-label="Open site shortcuts" className="quick-guide" onClick={() => guide.current?.showModal()}><Command size={20} /></button>
    </div>
    <dialog className="site-dialog shortcut-dialog" ref={guide} aria-labelledby="shortcut-title" onClick={event => { if (event.target === event.currentTarget) guide.current?.close() }}>
      <div className="dialog-content">
        <div className="dialog-top"><p className="eyebrow">SS / QUICK LINKS</p><form method="dialog"><button className="icon-button" aria-label="Close site shortcuts"><X size={21} /></button></form></div>
        <h2 id="shortcut-title">Go straight to…</h2>
        {[[ 'work', 'Explore projects' ], [ 'skills', 'Browse the toolkit' ], [ 'contact', 'Start an enquiry' ]].map(([id, label]) => <a className="shortcut-row" key={id} href={`#${id}`} onClick={() => guide.current?.close()}>{label}<ArrowUpRight size={17} /></a>)}
        <button type="button" className="shortcut-row" onClick={copyEmail}>Copy email address <Copy size={17} /></button>
        <button type="button" className="shortcut-row" aria-pressed={paused} onClick={toggleMotion}>Pause motion <span aria-hidden="true">{paused ? 'ON' : 'OFF'}</span></button>
        <p role="status" className="copy-status">{copyStatus}</p>
      </div>
    </dialog>
  </>
}

type Group = { name: string; label: string; icon: string; keys: string[]; color: string; skills: string[] }
type DeckPose = { x: number; y: number; width: number; pitch: number; yaw: number; roll: number; scatter: number }

function blendPose(a: DeckPose, b: DeckPose, t: number): DeckPose {
  return {
    x: mix(a.x, b.x, t), y: mix(a.y, b.y, t), width: mix(a.width, b.width, t),
    pitch: mix(a.pitch, b.pitch, t), yaw: mix(a.yaw, b.yaw, t), roll: mix(a.roll, b.roll, t),
    scatter: mix(a.scatter, b.scatter, t),
  }
}

function atAnchor(box: DOMRect, pitch: number, yaw: number, roll: number): DeckPose {
  return { x: box.left + box.width / 2, y: box.top + box.height / 2, width: box.width, pitch, yaw, roll, scatter: 0 }
}

export function MotionStage({ groups }: { groups: Group[] }) {
  const board = useRef<HTMLDivElement>(null)
  const [selected, setSelected] = useState<number | null>(null)
  const [hovered, setHovered] = useState<number | null>(null)
  const [interactive, setInteractive] = useState(false)
  const active = hovered ?? selected
  const keys = groups.flatMap((group, index) => group.keys.map(label => ({ label, group, index })))

  useEffect(() => {
    const deck = board.current!
    const heroNode = document.getElementById('deck-hero')!
    const skillNode = document.getElementById('deck-skills')!
    const footerNode = document.getElementById('deck-footer')!
    const skillSection = document.getElementById('skills')!
    const compact = matchMedia('(max-width: 800px), (prefers-reduced-motion: reduce)')
    const fine = matchMedia('(pointer: fine)')
    const caps = Array.from(deck.querySelectorAll<HTMLButtonElement>('.deck-key'), (element, i) => {
      const column = i % 6
      const row = Math.floor(i / 6)
      const side = column < 3 ? -1 : 1
      const pattern = (i * 17 % 37) / 36
      return {
        element, side, row,
        seed: i * 2.39996,
        delay: (row * .55 + Math.abs(column - 2.5) * .9) * .028,
        edge: .3 + pattern * .19,
        lane: (row - 2.5) * .116 + (pattern - .5) * .16,
        lift: .65 + pattern * .6,
        turn: side * (36 + pattern * 61),
      }
    })
    let frame = 0
    let lastTime = 0
    let current: DeckPose | undefined
    let drift = 0
    let lastCapsAtRest = false
    // inherited custom properties restyle the whole deck, so only write the ones that changed
    const written = new Map<string, string>()
    const put = (name: string, value: string) => {
      if (written.get(name) === value) return
      written.set(name, value)
      deck.style.setProperty(name, value)
    }
    let scattered = false
    let previousInteractive = false
    let pointerX = 0, pointerY = 0, tiltX = 0, tiltY = 0

    function paint(time: number) {
      frame = 0
      const hero = heroNode.getBoundingClientRect()
      const skill = skillNode.getBoundingClientRect()
      const footer = footerNode.getBoundingClientRect()
      const skillRect = skillSection.getBoundingClientRect()
      const height = innerHeight
      const pageWidth = document.documentElement.clientWidth
      const quiet = compact.matches || document.documentElement.dataset.motion === 'off'
      const heroPose = atAnchor(hero, 36, -15, 12)
      const skillPose = atAnchor(skill, 35, -12, 7)
      const footerPose = atAnchor(footer, 45, 14, -19)
      const field: DeckPose = { x: pageWidth / 2, y: height * .53, width: skill.width * .78, pitch: 9, yaw: 0, roll: -4, scatter: 1 }
      let target: DeckPose

      if (quiet) {
        const skillVisible = skill.bottom > 0 && skill.top < height
        const footerVisible = footer.bottom > 0 && footer.top < height
        target = skillVisible ? skillPose : footerVisible ? footerPose : heroPose
        if (!skillVisible && !footerVisible && (hero.bottom <= 0 || hero.top >= height)) target.width = 0
      } else if (hero.bottom > height * .23) {
        const t = smooth(clamp((height * .84 - hero.bottom) / (height * .61)))
        target = blendPose(heroPose, field, t)
      } else if (skillRect.top > height * .86) {
        target = field
      } else if (skillRect.bottom > height * .14) {
        const arriving = (skillRect.top - height * .135) / (height * .725)
        const leaving = (height * .84 - skillRect.bottom) / (height * .70)
        target = blendPose(skillPose, field, smooth(clamp(Math.max(arriving, leaving))))
      } else {
        const t = smooth(clamp((height * 1.30 - footer.top) / (height * 1.00)))
        target = blendPose(field, footerPose, t)
      }

      const nextDrift = scrollY / 560
      const elapsed = lastTime && time - lastTime < 45 ? time - lastTime : 16.7
      const follow = 1 - Math.exp(-elapsed / 65)
      const docked = current?.scatter === 0 && target.scatter === 0
      current = !current || quiet || docked ? target : blendPose(current, target, follow)
      drift = quiet || docked ? nextDrift : mix(drift, nextDrift, follow)
      lastTime = time
      const unsettled = !quiet && (
        Math.abs(current.scatter - target.scatter) > .001 ||
        Math.abs(current.x - target.x) + Math.abs(current.y - target.y) + Math.abs(current.width - target.width) > .75 ||
        (target.scatter > 0 && Math.abs(drift - nextDrift) > .005)
      )
      if (!unsettled) current = target
      const { x, y, width, scatter, pitch, yaw, roll } = current
      const wantedX = quiet ? 0 : pointerX * (1 - scatter) * 9
      const wantedY = quiet ? 0 : pointerY * (1 - scatter) * 5
      tiltX = quiet ? 0 : mix(tiltX, wantedX, follow)
      tiltY = quiet ? 0 : mix(tiltY, wantedY, follow)
      const skillVisible = width > 0 && scatter < .035 && target.scatter < .035 &&
        skillRect.top <= height * .41 && skillRect.bottom > height * .40 && skill.bottom > 0 && skill.top < height
      if (skillVisible !== previousInteractive) { previousInteractive = skillVisible; setInteractive(skillVisible) }

      put('--deck-x', `${x.toFixed(1)}px`)
      put('--deck-y', `${y.toFixed(1)}px`)
      put('--deck-width', `${Math.max(0, width).toFixed(1)}px`)
      const recoil = Math.sin(scatter * Math.PI)
      put('--pitch', `${(pitch - tiltY + recoil * 13).toFixed(2)}deg`)
      put('--yaw', `${(yaw + tiltX - recoil * 9).toFixed(2)}deg`)
      put('--roll', `${(roll + recoil * 9).toFixed(2)}deg`)
      put('--base', (1 - smooth(clamp((scatter - .035) / .45))).toFixed(3))
      put('--plate-drop', `${(scatter * -65).toFixed(1)}px`)
      const soften = smooth(clamp((scatter - .12) / .55))
      put('--ghost', (1 - soften * .55).toFixed(2))
      put('--stage', width > 0 ? '1' : '0')
      // once the keys are mostly in flight, drop the walls, sockets and plate: far fewer 3D layers to composite
      if ((scatter > .55) !== scattered) { scattered = scatter > .55; deck.classList.toggle('deck-scattered', scattered) }

      if (scatter > 0 || !lastCapsAtRest) {
        for (const { element, side, row, seed, delay, edge, lane, lift, turn } of caps) {
          const phase = clamp((scatter - delay) / (.84 - delay * .25))
          const travel = smooth(phase)
          const arc = Math.sin(phase * Math.PI)
          const float = drift + seed
          if (phase === 0) {
            element.style.removeProperty('--flight')
            continue
          }
          const dx = side * (pageWidth * edge * travel + width * .17 * arc) + Math.cos(float * 1.2) * 19 * travel
          const dy = height * lane * travel - height * (row % 2 ? .20 : .13) * arc + Math.sin(float) * 22 * travel
          const depth = (86 * arc + 22 * travel * Math.cos(float * .85)) * lift
          const flip = turn * (.65 * travel + .95 * arc)
          const twist = side * 58 * arc + 32 * travel * Math.sin(float)
          element.style.setProperty('--flight', `translate3d(${dx}px,${dy}px,${depth}px) rotateX(${flip}deg) rotateY(${twist}deg) rotateZ(${(side * 44 + 30 * Math.cos(seed)) * travel}deg) scale(${1 - .42 * travel})`)
        }
      }
      lastCapsAtRest = scatter === 0
      if (unsettled || Math.abs(tiltX - wantedX) + Math.abs(tiltY - wantedY) > .03) frame = requestAnimationFrame(paint)
    }

    const queue = () => { if (!frame) frame = requestAnimationFrame(paint) }
    const point = (event: PointerEvent) => {
      if (!fine.matches || compact.matches || current?.scatter === 1 || event.pointerType !== 'mouse') return
      pointerX = event.clientX / innerWidth * 2 - 1
      pointerY = event.clientY / innerHeight * 2 - 1
      queue()
    }
    const resetPointer = () => { pointerX = pointerY = 0; queue() }
    const resize = new ResizeObserver(queue)
    resize.observe(document.body)
    for (const node of [heroNode, skillNode, footerNode]) resize.observe(node)
    addEventListener('scroll', queue, { passive: true })
    addEventListener('resize', queue)
    addEventListener('pointermove', point, { passive: true })
    document.documentElement.addEventListener('pointerleave', resetPointer)
    addEventListener('portfolio-motion', queue)
    compact.addEventListener('change', queue)
    paint(performance.now())
    return () => {
      resize.disconnect()
      cancelAnimationFrame(frame)
      removeEventListener('scroll', queue)
      removeEventListener('resize', queue)
      removeEventListener('pointermove', point)
      document.documentElement.removeEventListener('pointerleave', resetPointer)
      removeEventListener('portfolio-motion', queue)
      compact.removeEventListener('change', queue)
    }
  }, [])

  return <div className="skills-grid">
    <div className="skill-list" onPointerLeave={() => setHovered(null)}>
      {groups.map((group, index) => <div className={`skill-row ${active === index ? 'skill-active' : ''}`} key={group.name} onPointerEnter={() => setHovered(index)} style={{ '--skill': group.color } as CSSProperties}>
        <button className="skill-trigger" type="button" aria-pressed={selected === index} onClick={() => setSelected(selected === index ? null : index)}>
          <span className="skill-number">{String(index + 1).padStart(2, '0')}</span><span>{group.label}</span><span aria-hidden="true">{group.icon}</span>
        </button>
        <div className="tags">{group.skills.map(skill => <span key={skill}>{skill}</span>)}</div>
      </div>)}
    </div>
    <div className="skill-visual"><div className="skill-frame">
      <span className="skill-legend">{keys.length} KEYS / {groups.length} AREAS</span>
      <div className="deck-anchor skills-deck" id="deck-skills" aria-hidden="true" />
      <span className="skill-caption">{active === null ? 'SELECT A GROUP OR KEY' : groups[active].label.toUpperCase()}</span>
    </div></div>
    <div ref={board} className={`build-deck ${interactive ? 'deck-interactive' : ''}`} aria-hidden={!interactive} inert={!interactive} onPointerLeave={() => setHovered(null)}>
      <div className="board-plate" />
      {keys.map(({ label, group, index }) =>
        <div className={`key-slot ${interactive && active === index ? 'key-slot-lit' : ''}`} key={label}
          style={{ '--key-color': group.color } as CSSProperties}>
          <span className="key-socket" aria-hidden="true" />
          <button className="deck-key"
          type="button" aria-label={`${keyIcons[label]?.title ?? label}: ${group.label}`} aria-pressed={selected === index}
          onPointerEnter={() => setHovered(index)} onFocus={() => setHovered(index)} onBlur={() => setHovered(null)} onClick={() => setSelected(selected === index ? null : index)}
          >
            <span className="key-back" aria-hidden="true" />
            <span className="key-walls" aria-hidden="true"><i /><i /><i /><i /></span>
            <span className="key-face">{keyIcons[label] ? <svg className="key-logo" viewBox="0 0 24 24" aria-hidden="true"><path d={keyIcons[label].path} /></svg> : <b>{label}</b>}</span>
          </button>
        </div>
      )}
    </div>
  </div>
}

export function ContactDesk({ contact, openToWork }: { contact: Contact; openToWork: boolean }) {
  const [draft, setDraft] = useState<{ subject: string; body: string } | null>(null)
  const [notice, setNotice] = useState('')
  const [draftNotice, setDraftNotice] = useState('')

  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const body = `${data.get('message')}\n\nFrom: ${data.get('name')}\nReply to: ${data.get('email')}${data.get('phone') ? `\nPhone: ${data.get('phone')}` : ''}`
    setDraft({ subject: `Portfolio enquiry: ${data.get('topic')}`, body })
    setDraftNotice('')
  }

  // mailto only works when the visitor has a default mail app set up, so offer webmail and copy as well
  const q = encodeURIComponent
  const links = draft && {
    gmail: `https://mail.google.com/mail/?view=cm&fs=1&to=${q(contact.email)}&su=${q(draft.subject)}&body=${q(draft.body)}`,
    outlook: `https://outlook.live.com/mail/0/deeplink/compose?to=${q(contact.email)}&subject=${q(draft.subject)}&body=${q(draft.body)}`,
    app: `mailto:${contact.email}?subject=${q(draft.subject)}&body=${q(draft.body)}`,
  }

  async function copyDraft() {
    if (!draft) return
    try {
      await navigator.clipboard.writeText(`To: ${contact.email}\nSubject: ${draft.subject}\n\n${draft.body}`)
      setDraftNotice(`Copied. Paste it into an email to ${contact.email}.`)
    } catch {
      setDraftNotice('Copy is unavailable here. Use one of the other options.')
    }
  }

  return <div className="contact-grid">
    <form className="contact-form" onSubmit={prepare} onChange={() => { if (draft) setDraft(null) }}>
      <div className="field-pair"><label>Your name <span>*</span><input name="name" autoComplete="name" placeholder="What should I call you?" maxLength={100} required /></label><label>Email <span>*</span><input name="email" type="email" autoComplete="email" placeholder="Where can I reply?" maxLength={254} required /></label></div>
      <label>Phone <small>(optional)</small><input name="phone" type="tel" autoComplete="tel" maxLength={40} /></label>
      <fieldset><legend>What’s this about?</legend><div className="topic-list">{['Job opportunity', 'Freelance project', 'Collaboration', 'Something else'].map((topic, i) => <label key={topic}><input type="radio" name="topic" value={topic} defaultChecked={i === 0} /><span>{topic}</span></label>)}</div></fieldset>
      <label>Message <span>*</span><textarea name="message" rows={5} placeholder="A little about what you have in mind…" maxLength={1400} required /></label>
      <p className="form-hint">This prepares an email draft for you to send. Nothing is sent from this site.</p>
      {draft && links ? <>
        <p className="draft-ready">Draft ready. Send it from:</p>
        <div className="draft-actions">
          <a className="button button-green" href={links.gmail} target="_blank" rel="noopener noreferrer">Gmail <ArrowUpRight size={16} /></a>
          <a className="button button-outline" href={links.outlook} target="_blank" rel="noopener noreferrer">Outlook <ArrowUpRight size={16} /></a>
          <a className="button button-outline" href={links.app}>Email app <ArrowUpRight size={16} /></a>
          <button className="button button-outline" type="button" onClick={copyDraft}>Copy message <Copy size={16} /></button>
        </div>
        <p className="draft-meta"><button type="button" className="text-button" onClick={() => setDraft(null)}>Edit draft</button>{draftNotice && <span role="status">{draftNotice}</span>}</p>
      </> : <button className="button button-green" type="submit">Prepare email <ArrowUpRight size={16} /></button>}
      <p role="status" className="sr-only">{draft ? 'Draft ready. Choose Gmail, Outlook, your email app, or copy the message.' : ''}</p>
    </form>
    <aside className="contact-card"><h3>Reach me directly.</h3>
      {openToWork && <p className="availability"><span className="signal" />Open to opportunities</p>}
      <div className="contact-link"><Mail size={18} /><div><span>Email</span><a href={`mailto:${contact.email}`}>{contact.email}</a></div><button type="button" className="icon-button" aria-label="Copy email" onClick={async () => {
        try { await navigator.clipboard.writeText(contact.email); setNotice('Copied!') } catch { setNotice('Copy is unavailable. Use the email link.') }
      }}><Copy size={17} /></button></div>
      <a className="contact-link" href={contact.github}><Github size={18} /><div><span>GitHub</span>See my repositories</div><ArrowUpRight size={17} /></a>
      <a className="contact-link" href={contact.linkedin}><Linkedin size={18} /><div><span>LinkedIn</span>Connect with me</div><ArrowUpRight size={17} /></a>
      <p className="copy-status" role="status">{notice}</p>
    </aside>
  </div>
}
