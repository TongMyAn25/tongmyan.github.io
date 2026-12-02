import { Download } from 'lucide-react'
import { useLang } from '../i18n/LanguageContext'
import { profile } from '../data/profile'

// A CV button is active only when its file path is set in src/data/profile.ts.
export default function CvButtons() {
  const { t } = useLang()
  const items = [{ key: 'en', label: t.cv.en, file: profile.cv.en }, { key: 'vi', label: t.cv.vi, file: profile.cv.vi }]
  return (
    <div className="cv">
      <h3 className="item-title">{t.cv.title}</h3>
      <div className="actions left">
        {items.map(({ key, label, file }) => file
          ? <a key={key} className="btn" href={file} download><Download size={16} aria-hidden /> {label}</a>
          : <button key={key} className="btn disabled" disabled>{label} — {t.cv.soon}</button>)}
      </div>
    </div>
  )
}
