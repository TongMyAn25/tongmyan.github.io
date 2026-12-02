import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { useLang } from '../i18n/LanguageContext'
import type { Project } from '../data/projects'

export default function ProjectCard({ project }: { project: Project }) {
  const { t } = useLang()
  const item = t.projects.items[project.slug as keyof typeof t.projects.items]
  return (
    <Link to={`/projects/${project.slug}`} className="project-card">
      <div>
        <p className="kicker">{item.type}</p>
        <h3>{item.title}</h3>
        <p className="muted">{item.summary}</p>
      </div>
      <span className="open">{t.projects.open} <ArrowUpRight size={16} aria-hidden /></span>
    </Link>
  )
}
