import { ArrowDown, ArrowRight, ArrowUpRight, Github, Linkedin } from 'lucide-react'
import Image from 'next/image'
import CircuitLab from '@/components/CircuitLab'
import { ProjectArchive, ProjectLinks } from '@/components/PortfolioArchive'
import ContactDesk from '@/components/ContactDesk'
import { certificates, contact, education, experiences, personalInfo, projects, skills } from '@/data/portfolio'

const cases = [
  { id: 'digital-circuit-simulator', title: 'Digital Circuit Simulator', type: 'Desktop engineering', lead: 'A workbench for building and testing digital logic.', detail: 'Signals update live as you wire the circuit. Exports of large truth tables run in chunks, so you can cancel them without locking up the editor.', kind: 'circuit' },
  { id: 'static-site-builder', title: 'Static Site Builder', type: 'Web application', lead: 'A visual editor for building websites without writing code.', detail: 'I built the editor, the template library, and the publishing workflow. The editor also supports multiple pages and custom domains.', kind: 'builder' },
  { id: 'omrelite', title: 'OMRElite', type: 'Mobile & computer vision', lead: 'Grade paper answer sheets with a phone camera.', detail: 'Create a printable answer sheet, scan completed sheets, then review and export the results from the app.', kind: 'omr' },
  { id: 'algoloom', title: 'AlgoLoom', type: 'Developer tools', lead: 'A place to practice algorithms with feedback beyond pass or fail.', detail: 'Progressive hints offer a nudge before giving away the answer. The platform also handles code execution and tracks practice over time.', kind: 'code' },
] as const

function CaseMedia({ kind }: { kind: typeof cases[number]['kind'] }) {
  if (kind === 'builder') return <figure className="case-media case-builder">
    <Image src="/work-builder.webp" alt="Annotated screenshot of the Static Site Builder editor with its component list, canvas, and property panel" width={1440} height={810} sizes="(max-width: 760px) 100vw, 60vw" />
    <figcaption>PRODUCT SCREEN / STATIC SITE BUILDER</figcaption>
  </figure>
  if (kind === 'omr') return <figure className="case-media case-omr">
    <Image src="/work-omr.webp" alt="OMRElite project architecture diagram" width={960} height={1012} sizes="(max-width: 760px) 100vw, 60vw" />
    <figcaption>ARCHITECTURE / FROM ANSWER SHEET TO REPORT <a href="/work-omr.webp">Open diagram <ArrowUpRight size={13} /></a></figcaption>
  </figure>
  if (kind === 'circuit') return <figure className="case-media case-circuit">
    <div className="metric"><span>MEMORY / LARGE TRUTH TABLE</span><strong>800 <i>→</i> 45 <small>MB</small></strong><p>Approximate process memory before and after the truth-table redesign, as reported in the project notes.</p></div>
    <figcaption>ENGINEERING NOTE / NOT A PRODUCT SCREEN</figcaption>
  </figure>
  return <figure className="case-media case-code">
    <div className="edge-code"><span>THE PRACTICE LOOP</span><ol><li>Pick a problem.</li><li>Write and run a solution.</li><li>Ask for a hint if you’re stuck.</li></ol></div>
    <figcaption>PRODUCT FLOW / ALGOLOOM</figcaption>
  </figure>
}

export default function HomePage() {
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <header className="studio-header">
      <div className="wrap header-inner">
        <a className="mark" href="#main" aria-label="Sadman Sakib home"><span>SS<span>.</span></span><strong>Sadman Sakib</strong></a>
        <nav aria-label="Primary"><a href="#work">Work</a><a href="#background">About</a><a href="#contact">Contact <ArrowUpRight size={13} /></a></nav>
      </div>
    </header>
    <main id="main">
      <section className="intro">
        <div className="wrap intro-grid">
          <div className="intro-copy">
            <p className="kicker"><span /> SOFTWARE DEVELOPER · RAJSHAHI, BD</p>
            <h1><span>From logic gates</span> <span>to <em>live apps.</em></span></h1>
            <p className="hero-lead">I’m {personalInfo.name}. I build web and mobile apps, and I like getting into the systems that make them work.</p>
            <div className="intro-links"><a className="action action-primary" href="#work">See selected work <ArrowDown size={17} /></a><a className="action action-quiet" href={contact.github}><Github size={17} /> GitHub</a></div>
          </div>
          <CircuitLab />
        </div>
        <div className="wrap intro-index"><span>SADMAN SAKIB / PORTFOLIO</span><span>01 — 03</span></div>
      </section>
      <section className="paper chapter" id="work">
        <div className="wrap">
          <div className="chapter-head"><p className="chapter-number">01 / WORK</p><div><h2>Selected work.</h2><p>Four projects where the hard part was more interesting than the interface alone.</p></div></div>
          <div className="case-list">
            {cases.map((item, i) => {
              const project = projects.find(p => p.id === item.id)!
              return <article className="case" key={item.id} id={item.id}>
                <CaseMedia kind={item.kind} />
                <div className="case-copy">
                  <p className="kicker">0{i + 1} / {item.type}</p>
                  <h3>{item.title}</h3>
                  <p className="case-lead">{item.lead}</p>
                  <p className="case-detail">{item.detail}</p>
                  <ul className="tech-list" aria-label="Technologies">{project.technologies.slice(0,4).map(tech => <li key={tech}>{tech}</li>)}</ul>
                  <ProjectLinks project={project} />
                </div>
              </article>
            })}
          </div>
          <div className="all-work" id="archive"><div className="archive-title"><h2>Project archive</h2><span>{projects.length} PROJECTS</span></div><ProjectArchive projects={projects} /></div>
        </div>
      </section>
      <section className="background chapter" id="background">
        <div className="wrap">
          <div className="chapter-head"><p className="chapter-number">02 / ABOUT</p><div><h2>Behind the work.</h2><p>I’m drawn to the part of a project where the interface, data, and deployment all have to agree.</p></div></div>
          <div className="background-grid">
            <aside className="identity"><Image src="/sadman-profile.webp" alt="Sadman Sakib" width={420} height={420} loading="lazy" /><div><strong>{personalInfo.name}</strong><span>{personalInfo.location}</span></div></aside>
            <div className="records">
              <div><h3>Experience</h3>{experiences.map(job => <article className="resume-row" key={job.id}><p className="kicker">{job.startDate} — {job.current ? 'Present' : job.endDate}</p><h4>{job.title}</h4><p>{job.company}</p><ul>{job.achievements.map(achievement => <li key={achievement}>{achievement}</li>)}</ul></article>)}</div>
              <div><h3>Education</h3>{education.map(entry => <article className="resume-row" key={entry.id}><p className="kicker">{entry.startDate.slice(0,4)} — {entry.current ? 'Present' : entry.endDate}</p><h4>{entry.degree}</h4><p>{entry.institution}</p>{!!entry.relevant_courses?.length && <details><summary>Relevant coursework</summary><ul>{entry.relevant_courses.map(course => <li key={course}>{course}</li>)}</ul></details>}</article>)}</div>
              <div><h3>Recognition & training</h3>{certificates.map(entry => <article className="resume-row" key={entry.id}><p className="kicker">{entry.date} / {entry.issuer}</p><h4>{entry.name}</h4>{(entry.imageUrl || entry.credentialUrl) && <a className="text-link" href={entry.imageUrl || entry.credentialUrl}>View certificate <ArrowUpRight size={14} /></a>}</article>)}</div>
              <div><h3>Toolkit</h3><div className="toolkit">{Array.from(new Set(skills.map(skill => skill.category))).map(category => <details key={category}><summary>{category}</summary><ul className="tech-list">{skills.filter(skill => skill.category === category).map(skill => <li key={skill.name}>{skill.name}</li>)}</ul></details>)}</div></div>
            </div>
          </div>
        </div>
      </section>
      <section className="paper chapter contact-chapter" id="contact"><div className="wrap">
        <div className="chapter-head"><p className="chapter-number">03 / CONTACT</p><div><h2>Let’s talk.</h2><p>Tell me what you’re building and where you could use a hand.</p></div></div>
        <ContactDesk contact={contact} openToWork={personalInfo.openToWork} />
      </div></section>
    </main>
    <footer className="studio-footer"><div className="wrap footer-line"><b>Sadman Sakib<span>.</span></b><div><a href={contact.github} aria-label="GitHub"><Github size={17} /></a><a href={contact.linkedin} aria-label="LinkedIn"><Linkedin size={17} /></a><a href="#main">Back to top <ArrowRight size={15} /></a></div></div></footer>
  </>
}
