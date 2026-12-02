import { useLang } from '../i18n/LanguageContext'
import { profile } from '../data/profile'
export default function Footer() {
  const { t } = useLang()
  return (
    <footer className="site-footer">
      <div className="wrap footer-row">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span>{t.footer.note}</span>
      </div>
    </footer>
  )
}
