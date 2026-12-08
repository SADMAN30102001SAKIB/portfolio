import { ArrowDown, ArrowUpRight, Award, Github, GraduationCap, Linkedin, MapPin } from 'lucide-react'
import Image from 'next/image'
import { certificates, contact, education, experiences, personalInfo, projects, skills } from '@/data/portfolio'
import { ContactDesk, SiteControls, MotionStage } from '@/components/PortfolioMotion'
import { ProjectRail } from '@/components/PortfolioWork'
import { ProjectArchive } from '@/components/PortfolioArchive'
import PortraitPixels from '@/components/PortraitPixels'

const groups = [
  { name: 'Frontend', label: 'Interface & web', icon: '▣', keys: ['TS', 'JS', 'REACT', 'NEXT', 'CSS', 'HTML'], color: '#c4fb45' },
  { name: 'Backend', label: 'Servers & APIs', icon: '⌘', keys: ['NODE', 'API', 'FLASK', 'DJANGO', 'GQL', 'WS'], color: '#b3a6ff' },
  { name: 'Mobile', label: 'Mobile', icon: '▯', keys: ['RN', 'ANDROID'], color: '#ffa889' },
  { name: 'Database', label: 'Data & storage', icon: '◉', keys: ['PG', 'REDIS', 'SQL', 'MONGO', 'PRISMA'], color: '#a6dfef' },
  { name: 'DevOps', label: 'Infrastructure', icon: '↟', keys: ['DOCKER', 'CI', 'CF', 'VPS', 'NGINX', 'EDGE'], color: '#f4d977' },
  { name: 'Language', label: 'Programming languages', icon: '◈', keys: ['C++', 'PY', 'C', 'PHP'], color: '#c2ecad' },
  { name: 'Tools', label: 'Developer tools', icon: '✣', keys: ['GIT', 'PNPM', 'CODE', 'WSL'], color: '#f4b9da' },
  { name: 'Other', label: 'Integrations & hardware', icon: '⊞', keys: ['CV', 'PAY', 'AI'], color: '#f6f1e3' },
].map(group => ({ ...group, skills: skills.filter(skill => skill.category === group.name).map(skill => skill.name) }))

const ticker = ['TypeScript', 'Next.js', 'React Native', 'PostgreSQL', 'Docker', 'Python', 'Node.js', 'Cloudflare']
const selectedIds = ['digital-circuit-simulator', 'algoloom', 'static-site-builder', 'omrelite', 'disposable-browser-service', 'ruet-result-system', 'multiplayer-snake', 'ode-solver']
const selected = selectedIds.map(id => projects.find(project => project.id === id)!)

function Marker({ number, children }: { number: string; children: React.ReactNode }) {
  return <p className="section-marker"><span>[{number}]</span>{children}</p>
}

function Ticker() {
  return <div className="ticker-band" aria-hidden="true">
    <div className="ticker ticker-back"><div>{[0, 1].map(i => <span key={i}>THINK · BUILD · TEST · SHIP · THINK · BUILD · TEST · SHIP · THINK · BUILD · TEST · SHIP · </span>)}</div></div>
    <div className="ticker ticker-front"><div>{[0, 1].map(i => <span key={i}>{ticker.join(' ✦ ')} ✦ </span>)}</div></div>
  </div>
}

export default function HomePage() {
  return <div className="portfolio">
    <SiteControls email={contact.email} />
    <main id="main">
      <section className="hero panel-light" id="home" data-theme="light">
        <div className="shell hero-layout">
          <div className="hero-copy">
            <p className="eyebrow"><span className="signal" /> SOFTWARE DEVELOPER <span className="hero-index">/ 001</span></p>
            <h1 className="hero-title" aria-label={personalInfo.name}><span aria-hidden="true">{'SADMAN'.split('').map((c, i) => <span key={i} style={{ animationDelay: `${i * 45 + 340}ms` }}>{c}</span>)}</span></h1>
            <p className="hero-name">SADMAN SAKIB<span aria-hidden="true">_</span></p>
            <p className="hero-intro">I build software you can actually use, from web and mobile apps to the systems behind them.</p>
            <div className="actions">
              <a className="button button-ink" href="#work">Explore my work <ArrowDown size={16} /></a>
              <a className="button button-paper" href="#contact">Get in touch <ArrowUpRight size={16} /></a>
            </div>
            <p className="hero-location"><MapPin size={13} />{personalInfo.location}{personalInfo.openToWork && <><span>·</span> Open to work</>}</p>
          </div>
          <div className="hero-visual">
            <div className="profile-window">
              <div className="profile-bar"><span className="window-dots">■ □ ■</span><b>PROFILE.SS</b><span>01 / 01</span></div>
              <div className="profile-image">
                <span className="profile-tag">FIG. 01<br />THE DEVELOPER</span>
                <Image className="profile-cutout" src="/sadman-cutout.webp" width={921} height={783} preload fetchPriority="high" alt="Sadman Sakib" />
                <span className="profile-cross" aria-hidden="true">+</span>
                <PortraitPixels />
              </div>
              <div className="profile-status"><span>● ONLINE</span><span>RAJSHAHI / BD</span></div>
            </div>
                        {personalInfo.openToWork && <a className="profile-stamp" href="#contact" aria-label="Open to work. Get in touch">OPEN TO<br /> WORK<span aria-hidden="true">↗</span></a>}
            <div className="deck-anchor hero-deck" id="deck-hero" aria-hidden="true" />
          </div>
        </div>
        <p className="shell hero-footer"><span>INDEPENDENT DEVELOPER PORTFOLIO</span><span>SCROLL TO EXPLORE ↓</span></p>
      </section>
      <Ticker />
      <section className="panel-light about section-pad" id="about" data-theme="light">
        <div className="shell">
          <Marker number="01">A little about me</Marker>
          <div className="about-grid">
            <h2 className="display display-sans reveal">From the interface to the infrastructure.</h2>
            <p className="reveal">I work across the stack, from React Native screens to databases and deployment. I like projects that make me think about the whole system, not just the part a user sees.</p>
          </div>
          <div className="stats">
            {[[projects.length, 'Projects in the archive'], [groups.length, 'Areas in my toolkit'], [education.length, 'Education milestones'], [certificates.length, 'Certificates & recognition']].map(([value, label]) => <div className="stat reveal" key={label}><b data-count={value}>{value}</b><span>{label}</span></div>)}
          </div>
        </div>
      </section>
      <section className="panel-dark section-pad skills" id="skills" data-theme="dark">
        <div className="shell">
          <Marker number="02">The toolkit</Marker>
          <h2 className="display reveal">What I work with.</h2>
          <p className="section-note">Select a skill group or a key to see how the tools fit together.</p>
          <MotionStage groups={groups} />
        </div>
      </section>
      <section className="panel-light work section-pad" id="work" data-theme="light">
        <ProjectRail projects={selected} />
        <div id="archive" className="shell archive">
          <Marker number="04">The archive</Marker>
          <h2 className="display reveal">More things I’ve made.</h2>
          <p className="section-note">The complete collection, grouped by what each project does.</p>
          <ProjectArchive projects={projects} />
        </div>
      </section>
      <section className="panel-dark section-pad" id="experience" data-theme="dark">
        <div className="shell experience-grid">
          <div className="experience-intro"><Marker number="05">Experience</Marker><h2 className="display reveal">Where I’ve<br /> worked.</h2><p className="section-note">What I owned, what I built, and the tools I used along the way.</p></div>
          <div className="timeline">{experiences.map(job => <article className="timeline-card reveal" key={job.id}>
            <p className="eyebrow timeline-date">{job.startDate} → {job.current ? 'PRESENT' : job.endDate}</p>
            <h3>{job.title}</h3><p className="timeline-company">{job.company} · {job.location}</p>
            <ul>{job.achievements.map(item => <li key={item}>{item}</li>)}</ul>
            <div className="tags">{job.technologies.map(tech => <span key={tech}>{tech}</span>)}</div>
            {job.websiteUrl && <a className="text-link" href={job.websiteUrl}>Company site <ArrowUpRight size={15} /></a>}
          </article>)}</div>
        </div>
      </section>
      <section className="panel-light section-pad" id="education" data-theme="light">
        <div className="shell">
          <Marker number="06">Education & recognition</Marker>
          <h2 className="display reveal">Where it started.</h2>
          <div className="education-grid">
            <div className="record-panel"><h3><GraduationCap size={23} /> Education</h3>{education.map(entry => <article className="record" key={entry.id}>
              <p className="eyebrow">{entry.startDate.slice(0, 4)} → {entry.current ? 'PRESENT' : entry.endDate}</p>
              <h4>{entry.degree}</h4><p>{entry.institution}</p>
              {!!entry.relevant_courses?.length && <details><summary>Relevant coursework</summary><ul>{entry.relevant_courses.map(course => <li key={course}>{course}</li>)}</ul></details>}
            </article>)}</div>
            <div className="record-panel"><h3><Award size={23} /> Recognition & training</h3>{certificates.map(entry => <article className="record" key={entry.id}>
              <p className="eyebrow">{entry.date}</p><h4>{entry.name}</h4><p>{entry.issuer}</p>
              {entry.description && <p>{entry.description}</p>}
              {(entry.imageUrl || entry.credentialUrl) && <a className="text-link" href={entry.imageUrl || entry.credentialUrl} target="_blank" rel="noreferrer">View certificate <ArrowUpRight size={14} /></a>}
            </article>)}</div>
          </div>
        </div>
      </section>
      <section className="panel-dark section-pad" id="contact" data-theme="dark">
        <div className="shell"><Marker number="07">Get in touch</Marker>
          <h2 className="display reveal">Have something in mind?<br /><em>Let’s talk.</em></h2>
          <p className="section-note">Tell me what you’re working on and where you could use a hand.</p>
          <ContactDesk contact={contact} openToWork={personalInfo.openToWork} />
        </div>
      </section>
    </main>
    <footer className="panel-dark site-footer" id="end" data-theme="dark">
      <div className="shell">
        <div className="footer-grid">
          <div><Marker number="08">End of transmission</Marker><p className="display footer-title reveal"><span>THINK.</span><span>BUILD.</span><span><em>SHIP.</em></span><span>REPEAT.</span></p>
            <div className="socials"><a href={contact.github} aria-label="GitHub"><Github size={19} /></a><a href={contact.linkedin} aria-label="LinkedIn"><Linkedin size={19} /></a><a href="#home" aria-label="Back to top"><ArrowUpRight size={19} /></a></div>
          </div>
          <div className="footer-visual"><div className="deck-anchor footer-deck" id="deck-footer" aria-hidden="true" /><span>FIG. 02 / THE BUILD DECK</span></div>
        </div>
        <div className="footer-bottom"><span>DESIGNED & BUILT FOR SADMAN SAKIB</span><a href={`mailto:${contact.email}`}>{contact.email}</a><a href="#home">BACK TO TOP ↑</a></div>
      </div>
    </footer>
    </div>
}
