// Only technologies named in my projects. No proficiency levels on purpose.
// The 'methods' names are translated, so they live in src/i18n/*.ts (skills.methods).
export const skillGroups: { key: 'web' | 'data' | 'methods'; items: string[] }[] = [
  { key: 'web', items: ['Python', 'Flask', 'Flask-Login', 'Flask-WTF', 'Jinja2', 'Bootstrap 5'] },
  { key: 'data', items: ['SQLite', 'SQLAlchemy'] },
  { key: 'methods', items: [] },
]
