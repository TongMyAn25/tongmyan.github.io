
import { Download, Eye } from 'lucide-react'
import { useLang } from '../i18n/LanguageContext'
import { profile } from '../data/profile'

export default function CvButtons() {
  const { t } = useLang()

  const items = [
    { key: 'en', label: t.cv.en, file: profile.cv.en },
    { key: 'vi', label: t.cv.vi, file: profile.cv.vi },
  ]

  return (
    <div className="cv">
      <h3 className="item-title">{t.cv.title}</h3>

      <div className="cv-list">
        {items.map(({ key, label, file }) => (
          <div key={key} className="cv-item">
            <h4 className="cv-item-title">{label}</h4>

            <div className="cv-item-actions">
              {file && (
                <>
                  <a
                    className="btn"
                    href={file}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Eye size={16} aria-hidden />
                    {t.cv.view}
                  </a>

                  <a
                    className="btn"
                    href={file}
                    download
                  >
                    <Download size={16} aria-hidden />
                    {t.cv.download}
                  </a>
                </>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
