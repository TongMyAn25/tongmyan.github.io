import type { ReactNode } from 'react'
export default function Section({ id, title, intro, children }: { id: string; title: string; intro?: string; children: ReactNode }) {
  return (
    <section id={id} className="section">
      <div className="wrap grid">
        <header className="section-head">
          <h2>{title}</h2>
          {intro && <p className="muted">{intro}</p>}
        </header>
        <div className="section-body">{children}</div>
      </div>
    </section>
  )
}
