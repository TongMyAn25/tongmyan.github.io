import { Link, useParams } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { useLang } from '../i18n/LanguageContext'
import { projects } from '../data/projects'
import Placeholder from '../components/Placeholder'

export default function ProjectDetail() {
  const { slug } = useParams()
  const { t } = useLang()
  const project = projects.find(p => p.slug === slug)
  const L = t.projects.labels
  if (!project) return <main className="wrap detail"><p>{t.projects.notFound}</p><Link to="/#projects">{t.projects.back}</Link></main>
  const item = t.projects.items[project.slug as keyof typeof t.projects.items]
  return (
    <main className="wrap detail">
      <Link to="/#projects" className="back"><ArrowLeft size={16} aria-hidden /> {t.projects.back}</Link>
      <p className="kicker">{item.type}</p>
      <h1>{item.title}</h1>
      <div className="detail-grid">
        <aside>
          <h2>{L.status}</h2><p>{t.projects.academic}</p>
          <h2>{L.stack}</h2>
          {project.tech.length ? <p>{project.tech.map(x => <span key={x} className="tag">{x}</span>)}</p> : <p className="muted">{t.projects.stackNote}</p>}
          <h2>{L.links}</h2>
          <p>{project.repo ? <a href={project.repo}>{L.repo}</a> : <><span className="muted">{L.repo}: </span><Placeholder /></>}</p>
          <p>{project.demo ? <a href={project.demo}>{L.demo}</a> : <><span className="muted">{L.demo}: </span><Placeholder /></>}</p>
        </aside>
        <div>
          <h2>{L.overview}</h2><p className="prose">{item.overview}</p>
          <h2>{L.features}</h2><p className="muted">{t.projects.featuresNote}</p>
        </div>
      </div>
    </main>
  )
}
