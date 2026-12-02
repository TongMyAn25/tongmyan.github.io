import { useLang } from '../i18n/LanguageContext'
// Marks content that still needs real information from the owner.
export default function Placeholder({ label }: { label?: string }) {
  const { t } = useLang()
  return <span className="placeholder">{label ?? t.placeholder}</span>
}
