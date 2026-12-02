// Non-translatable project facts. Text lives in src/i18n/*.ts under projects.items[slug].
export interface Project { slug: string; tech: string[]; repo: string | null; demo: string | null }
export const projects: Project[] = [
  { slug: 'neu-store', tech: ['Python', 'Flask', 'SQLite', 'SQLAlchemy', 'Flask-Login', 'Flask-WTF', 'Bootstrap 5', 'Jinja2'], repo: null, demo: null },
  { slug: 'blood-donation', tech: [], repo: null, demo: null },
]
