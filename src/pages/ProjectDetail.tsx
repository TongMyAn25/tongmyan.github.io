import { Link, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { useLang } from '../i18n/LanguageContext'
import { projects } from '../data/projects'

export default function ProjectDetail() {
  const { slug } = useParams()
  const { t } = useLang()
  const project = projects.find(p => p.slug === slug)
  const L = t.projects.labels
  if (!project) return <main className="wrap detail"><p>{t.projects.notFound}</p><Link to="/#projects">{t.projects.back}</Link></main>
  const item = t.projects.items[project.slug as keyof typeof t.projects.items]
  // Sections without real data are hidden, never shown as placeholders.
  return (
    <main className="wrap detail">
      <Link to="/#projects" className="back"><ArrowLeft size={16} aria-hidden /> {t.projects.back}</Link>
      <p className="kicker">{item.type}</p>
      <h1>{item.title}</h1>
      <div className="detail-grid">
        <aside>
          <h2>{L.status}</h2><p>{t.projects.academic}</p>
          {project.group && <><h2>{L.type}</h2><p>{t.projects.group}</p></>}
          {project.tech.length > 0 && <><h2>{L.stack}</h2><ul className="tags">{project.tech.map(x => <li key={x} className="tag">{x}</li>)}</ul></>}
          {(project.repo || project.demo) && <><h2 className="gap">{L.links}</h2>
            {project.repo && <p><a href={project.repo}>{L.repo}</a></p>}
            {project.demo && <p><a href={project.demo}>{L.demo}</a></p>}</>}
        </aside>
        <div>
          <h2>{L.overview}</h2><p className="prose">{item.overview}</p>
          {item.features.length > 0 && <><h2>{L.features}</h2><ul className="bullets">{item.features.map(x => <li key={x}>{x}</li>)}</ul></>}
          {item.contributions.length > 0 && <><h2>{L.contributions}</h2><p className="muted">{L.contribIntro}</p><ul className="bullets">{item.contributions.map(x => <li key={x}>{x}</li>)}</ul></>}
        </div>
      </div>
    </main>
  )
}
