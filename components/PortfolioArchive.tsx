import { ArrowUpRight } from 'lucide-react'
import type { Project } from '@/types'

export function ProjectLinks({ project }: { project: Project }) {
  return <div className="project-links">
    {project.liveUrl && <a className="text-link" href={project.liveUrl} aria-label={`Live site: ${project.title}`}>Live site <ArrowUpRight size={14} /></a>}
    {project.githubUrl && <a className="text-link" href={project.githubUrl} aria-label={`Source: ${project.title}`}>Source <ArrowUpRight size={14} /></a>}
    {project.videoUrl && <a className="text-link" href={project.videoUrl} aria-label={`Video demo: ${project.title}`}>Video demo <ArrowUpRight size={14} /></a>}
    {project.additionalLinks?.map(link => <a className="text-link" href={link.url} key={link.url}>{link.name} <ArrowUpRight size={14} /></a>)}
  </div>
}

export function ProjectArchive({ projects }: { projects: Project[] }) {
  const categories = [['Web Development', 'Web applications', '▣'], ['System Development', 'Systems & tooling', '⌘'], ['Mobile Development', 'Mobile apps', '▯'], ['Game Development', 'Games', '✣'], ['Other', 'Hardware & experiments', '⊞']]
  return <div className="archive-stack">{categories.map(([category, title, symbol], i) => {
    const entries = projects.filter(project => project.category === category)
    return <section key={category} className={`archive-panel ${i % 2 ? 'archive-dark' : ''}`}>
      <div className="archive-heading"><p className="eyebrow">{String(i + 1).padStart(2, '0')} / {String(entries.length).padStart(2, '0')} PROJECTS</p><span aria-hidden="true">{symbol}</span><h3>{title}</h3></div>
      <div className="archive-entries">{entries.map(project => <details className="archive-project" key={project.id}>
        <summary><span>{project.title}</span><span aria-hidden="true">+</span></summary>
        <p>{project.fullDescription}</p><div className="tags">{project.technologies.map(tech => <span key={tech}>{tech}</span>)}</div>
        <ProjectLinks project={project} />
      </details>)}</div>
    </section>
  })}</div>
}
