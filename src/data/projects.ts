// Non-translatable project facts. Text lives in src/i18n/*.ts under projects.items[slug].
// repo/demo stay null until real links exist; the page hides them when null.
export interface Project { slug: string; group: boolean; tech: string[]; repo: string | null; demo: string | null }
export const projects: Project[] = [
  { slug: 'neu-store', group: true, tech: ['Python', 'Flask', 'SQLite', 'SQLAlchemy', 'Flask-Login', 'Flask-WTF', 'Bootstrap 5', 'Jinja2', 'HTML', 'CSS', 'JavaScript'], repo: null, demo: null },
]
