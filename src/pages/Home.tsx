import { Code2, Database, Boxes, GitBranch, Mail, Linkedin, Github } from 'lucide-react'
import { Link } from 'react-router-dom'
import Section from '../components/Section'
import ProjectCard from '../components/ProjectCard'
import CvButtons from '../components/CvButtons'
import { useLang } from '../i18n/LanguageContext'
import { profile } from '../data/profile'
import { projects } from '../data/projects'
import { skillGroups } from '../data/skills'
import { experience } from '../data/experience'

const icons = [Code2, Database, Boxes, GitBranch]

export default function Home() {
  const { t, lang } = useLang()
  const cvFile = profile.cv[lang]
  const contacts = [
    { key: 'email', label: t.contact.email, value: profile.email, href: profile.email && `mailto:${profile.email}`, Icon: Mail },
    { key: 'linkedin', label: t.contact.linkedin, value: profile.linkedin, href: profile.linkedin, Icon: Linkedin },
    { key: 'github', label: t.contact.github, value: profile.github, href: profile.github, Icon: Github },
  ]
  // Only contact rows with a real value are shown; empty ones are hidden.
  const shown = contacts.filter(c => c.value && c.value.trim() && c.href)
  return (
    <main>
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-text">
            <p className="kicker">{t.hero.role}</p>
            <h1>{t.hero.headline}</h1>
            <div className="hero-foot">
              <p className="lead">{t.hero.intro}</p>
              <div className="actions">
                <Link className="btn primary" to="/#projects">{t.hero.viewProjects}</Link>
                <Link className="btn" to="/#contact">{t.hero.contact}</Link>
                {cvFile ? <a className="btn" href={cvFile} download>{t.cv.download}</a> : <button className="btn disabled" disabled>{t.hero.cvSoon}</button>}
              </div>
            </div>
          </div>
          <figure className="portrait">
            <div className="portrait-frame"><img src={profile.portrait} alt={t.hero.portraitAlt} /></div>
            <figcaption>
              <dl className="facts">
                {(['university', 'major', 'year', 'location', 'objective'] as const).map(k => (
                  <div key={k}><dt>{t.hero.facts[k]}</dt><dd>{profile.info[lang][k]}</dd></div>
                ))}
              </dl>
            </figcaption>
          </figure>
        </div>
      </section>

      <Section id="about" title={t.about.title}>
        {t.about.body.map((p, i) => <p key={i} className="prose">{p}</p>)}
      </Section>

      <Section id="skills" title={t.skills.title} intro={t.skills.intro}>
        <dl className="skills">
          {skillGroups.filter(g => g.items.length > 0).map(g => (
            <div key={g.key}>
              <dt>{t.skills.groups[g.key]}</dt>
              <dd><ul className="tags">{g.items.map(i => <li key={i} className="tag">{i}</li>)}</ul></dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="projects" title={t.projects.title} intro={t.projects.intro}>
        <div className="project-list">{projects.map(p => <ProjectCard key={p.slug} project={p} />)}</div>
      </Section>

      <Section id="education" title={t.education.title}>
        <h3 className="item-title">{t.education.degree}</h3>
        <p>{t.education.school}</p>
      </Section>

      <Section id="experience" title={t.experience.title}>
        {experience.map(e => {
          const item = t.experience.items[e.id as keyof typeof t.experience.items]
          return (
            <div key={e.id}>
              <h3 className="item-title">{item.role}</h3>
              <p>{item.text}</p>
              {e.period && <p className="muted">{e.period}</p>}
            </div>
          )
        })}
      </Section>

      <Section id="interests" title={t.interests.title} intro={t.interests.intro}>
        <ul className="interests">
          {t.interests.items.map((it, i) => {
            const Icon = icons[i]
            return <li key={it.title}><Icon size={20} aria-hidden /><div><h3>{it.title}</h3><p className="muted">{it.text}</p></div></li>
          })}
        </ul>
      </Section>

      <Section id="contact" title={t.contact.title} intro={t.contact.intro}>
        {shown.length > 0 && (
          <ul className="contacts">
            {shown.map(({ key, label, value, href, Icon }) => (
              <li key={key}><Icon size={18} aria-hidden /><span className="muted">{label}</span><a href={href!}>{value}</a></li>
            ))}
          </ul>
        )}
        <CvButtons />
      </Section>
    </main>
  )
}
