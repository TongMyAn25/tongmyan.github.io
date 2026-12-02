import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { en, type Dict } from './en'
import { vi } from './vi'

export type Lang = 'en' | 'vi'
const dicts: Record<Lang, Dict> = { en, vi }
interface Ctx { lang: Lang; t: Dict; setLang: (l: Lang) => void }
const LanguageContext = createContext<Ctx>({ lang: 'en', t: en, setLang: () => {} })

function initial(): Lang {
  try { return localStorage.getItem('lang') === 'vi' ? 'vi' : 'en' } catch { return 'en' }
}
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initial)
  useEffect(() => { document.documentElement.lang = lang }, [lang])
  const setLang = (l: Lang) => { setLangState(l); try { localStorage.setItem('lang', l) } catch { /* ignore */ } }
  return <LanguageContext.Provider value={{ lang, t: dicts[lang], setLang }}>{children}</LanguageContext.Provider>
}
export const useLang = () => useContext(LanguageContext)
