'use client'

import { ArrowUpRight, Command, Copy, Github, Linkedin, Mail, Menu, X } from 'lucide-react'
import { useEffect, useRef, useState, type CSSProperties, type FormEvent } from 'react'
import type { Contact } from '@/types'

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
  const [boot, setBoot] = useState(-1)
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
    let frame = 0
    let bootFrame = 0
    function sync() {
      const boundary = (header.current?.offsetHeight ?? 62) + 18
      const current = sections.filter(section => section.getBoundingClientRect().top <= boundary).pop() || sections[0]
      header.current?.setAttribute('data-tone', current.dataset.theme || 'light')
      const viewed = sections.filter(section => section.getBoundingClientRect().top <= innerHeight * .42).pop() || sections[0]
      setActive(viewed.id === 'education' ? 'experience' : viewed.id === 'end' ? 'contact' : viewed.id)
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

    if (!reduced.matches && !location.hash && scrollY < 30 && performance.now() < 1100) {
      const start = performance.now()
      const tick = (t: number) => {
        const value = clamp((t - start) / 570)
        setBoot(value >= 1 && t - start > 850 ? -1 : Math.floor(value * 100))
        if (t - start <= 850) bootFrame = requestAnimationFrame(tick)
      }
      bootFrame = requestAnimationFrame(tick)
    }
    return () => {
      observer.disconnect()
      cancelAnimationFrame(bootFrame)
      cancelAnimationFrame(frame)
      removeEventListener('scroll', queue)
      removeEventListener('resize', queue)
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
      <div className="boot-readout"><p>SS / PORTFOLIO OS</p><b>{String(boot).padStart(2, '0')}<small>%</small></b><span><i style={{ width: `${boot}%` }} /></span><p>INITIALIZING WORKSPACE</p></div>
      <div className="boot-tiles">{Array.from({ length: 48 }, (_, i) => <i key={i} style={{ '--tile': `${(i * 29 % 13) * 10}ms` } as CSSProperties} />)}</div>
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
    const contactSection = document.getElementById('contact')!
    const compact = matchMedia('(max-width: 800px), (prefers-reduced-motion: reduce)')
    let frame = 0
    let previousInteractive = false

    function paint() {
      const hero = heroNode.getBoundingClientRect()
      const skill = skillNode.getBoundingClientRect()
      const footer = footerNode.getBoundingClientRect()
      const skillRect = skillSection.getBoundingClientRect()
      const height = innerHeight
      let x = 0, y = 0, width = 0, scatter = 0, pitch = 29, yaw = -10, roll = 13

      if (compact.matches || document.documentElement.dataset.motion === 'off') {
        const skillVisible = skill.bottom > 0 && skill.top < height
        const target = skillVisible ? skill : footer.top < height && footer.bottom > 0 ? footer : hero
        x = target.left + target.width / 2
        y = target.top + target.height / 2
        width = target.bottom > 0 && target.top < height ? target.width : 0
        pitch = skillVisible ? 24 : 39
        roll = skillVisible ? -4 : -16
      } else if (hero.bottom > height * .36) {
        scatter = smooth(clamp((height * .77 - hero.bottom) / (height * .41)))
        x = mix(hero.left + hero.width / 2, innerWidth / 2, scatter)
        y = mix(hero.top + hero.height / 2, height * .56, scatter)
        width = mix(hero.width, skill.width * .78, scatter)
      } else if (skillRect.top > height * .59) {
        x = innerWidth / 2; y = height * .56; width = skill.width * .78; scatter = 1
      } else if (skillRect.bottom > height * .24) {
        const start = smooth(clamp((skillRect.top - height * .10) / (height * .49)))
        const end = smooth(clamp((height * .70 - skillRect.bottom) / (height * .46)))
        scatter = Math.max(start, end)
        x = mix(skill.left + skill.width / 2, innerWidth / 2, scatter)
        y = mix(skill.top + skill.height / 2, height * .55, scatter)
        width = mix(skill.width, skill.width * .78, scatter)
        pitch = 28; yaw = -8; roll = 8
      } else {
        const t = smooth(clamp((height * 1.14 - footer.top) / (height * .85)))
        x = mix(innerWidth / 2, footer.left + footer.width / 2, t)
        y = mix(height * .55, footer.top + footer.height / 2, t)
        width = mix(skill.width * .78, footer.width, t)
        scatter = 1 - t
        pitch = 44; yaw = 11; roll = -22
      }
      const skillVisible = width > 0 && scatter < .1 && skillRect.top <= height * .41 && skillRect.bottom > height * .40 &&
        skill.bottom > 0 && skill.top < height && contactSection.getBoundingClientRect().top > 0
      if (skillVisible !== previousInteractive) { previousInteractive = skillVisible; setInteractive(skillVisible) }
      deck.style.setProperty('--deck-x', `${x}px`)
      deck.style.setProperty('--deck-y', `${y}px`)
      deck.style.setProperty('--deck-width', `${Math.max(0, width)}px`)
      deck.style.setProperty('--pitch', `${pitch}deg`)
      deck.style.setProperty('--yaw', `${yaw}deg`)
      deck.style.setProperty('--roll', `${roll}deg`)
      deck.style.setProperty('--scatter', String(scatter))
      deck.style.setProperty('--base', String(1 - clamp(scatter * 1.65)))
      deck.style.setProperty('--drift', `${Math.sin(scrollY / 460) * 5}vmin`)
      deck.style.setProperty('--stage', width > 0 ? '1' : '0')
    }

    const queue = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(paint) }
    const resize = new ResizeObserver(queue)
    resize.observe(document.body)
    for (const node of [heroNode, skillNode, footerNode]) resize.observe(node)
    addEventListener('scroll', queue, { passive: true })
    addEventListener('resize', queue)
    addEventListener('portfolio-motion', queue)
    compact.addEventListener('change', queue)
    paint()
    return () => {
      resize.disconnect()
      cancelAnimationFrame(frame)
      removeEventListener('scroll', queue)
      removeEventListener('resize', queue)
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
      {keys.map(({ label, group, index }, i) => {
        const angle = i * 2.39996
        const spread = .72 + (i % 5) * .09
        const horizontal = Math.cos(angle)
        return <button className={`deck-key ${interactive && active === index ? 'key-lit' : ''}`} key={label}
          type="button" aria-label={`${label}: ${group.label}`} aria-pressed={selected === index}
          onPointerEnter={() => setHovered(index)} onFocus={() => setHovered(index)} onBlur={() => setHovered(null)} onClick={() => setSelected(selected === index ? null : index)}
          style={{ '--key-color': group.color, '--dx': `${((i % 7 === 0 ? horizontal : Math.sign(horizontal) * (.48 + Math.abs(horizontal) * .52)) * spread * 48).toFixed(3)}vw`, '--dy': `${(Math.sin(angle) * spread * 37).toFixed(3)}vh`, '--drift-factor': (i % 5 - 2) / 2, '--twist': `${(i * 23 % 121) - 60}deg` } as CSSProperties}><span>{label}</span></button>
      })}
    </div>
  </div>
}

export function ContactDesk({ contact, openToWork }: { contact: Contact; openToWork: boolean }) {
  const [draft, setDraft] = useState('')
  const [notice, setNotice] = useState('')

  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const body = `${data.get('message')}\n\nFrom: ${data.get('name')}\nReply to: ${data.get('email')}${data.get('phone') ? `\nPhone: ${data.get('phone')}` : ''}`
    setDraft(`mailto:${contact.email}?subject=${encodeURIComponent(`Portfolio enquiry: ${data.get('topic')}`)}&body=${encodeURIComponent(body)}`)
  }

  return <div className="contact-grid">
    <form className="contact-form" onSubmit={prepare} onChange={() => { if (draft) setDraft('') }}>
      <div className="field-pair"><label>Your name <span>*</span><input name="name" autoComplete="name" placeholder="What should I call you?" maxLength={100} required /></label><label>Email <span>*</span><input name="email" type="email" autoComplete="email" placeholder="Where can I reply?" maxLength={254} required /></label></div>
      <label>Phone <small>(optional)</small><input name="phone" type="tel" autoComplete="tel" maxLength={40} /></label>
      <fieldset><legend>What’s this about?</legend><div className="topic-list">{['Job opportunity', 'Freelance project', 'Collaboration', 'Something else'].map((topic, i) => <label key={topic}><input type="radio" name="topic" value={topic} defaultChecked={i === 0} /><span>{topic}</span></label>)}</div></fieldset>
      <label>Message <span>*</span><textarea name="message" rows={5} placeholder="A little about what you have in mind…" maxLength={1400} required /></label>
      <p className="form-hint">This prepares a draft for your email app. Nothing is sent from this site.</p>
      {draft ? <div className="draft-actions"><a className="button button-green" href={draft}>Open email draft <ArrowUpRight size={16} /></a><button className="button button-outline" type="button" onClick={() => setDraft('')}>Edit draft</button></div> : <button className="button button-green" type="submit">Prepare email <ArrowUpRight size={16} /></button>}
      <p role="status" className="sr-only">{draft ? 'Draft ready. Choose Open email draft to continue.' : ''}</p>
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
