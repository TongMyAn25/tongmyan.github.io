import { Link } from 'react-router-dom'
import { useLang } from '../i18n/LanguageContext'
import { profile } from '../data/profile'

const ids = ['about', 'skills', 'projects', 'education', 'experience', 'interests', 'contact'] as const
export default function Header() {
  const { lang, setLang, t } = useLang()
  return (
    <header className="site-header">
      <div className="wrap header-row">
        <Link to="/" className="brand">{profile.name}</Link>
        <nav aria-label="Main">
          {ids.map(id => <Link key={id} to={`/#${id}`}>{t.nav[id]}</Link>)}
        </nav>
        <div className="lang" role="group" aria-label="Language">
          {(['en', 'vi'] as const).map(l => (
            <button key={l} onClick={() => setLang(l)} aria-pressed={lang === l} className={lang === l ? 'on' : ''}>{l.toUpperCase()}</button>
          ))}
        </div>
      </div>
    </header>
  )
}
