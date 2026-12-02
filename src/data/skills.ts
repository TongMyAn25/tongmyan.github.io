// Only technologies named in NEU STORE. No proficiency levels on purpose.
// Groups with no items are hidden automatically. Group names are in src/i18n/*.ts (skills.groups).
export const skillGroups: { key: 'languages' | 'frameworks' | 'databases' | 'web'; items: string[] }[] = [
  { key: 'languages', items: ['Python', 'JavaScript'] },
  { key: 'frameworks', items: ['Flask', 'SQLAlchemy', 'Flask-Login', 'Flask-WTF', 'Jinja2', 'Bootstrap 5'] },
  { key: 'databases', items: ['SQLite', 'SQL'] },
  { key: 'web', items: ['HTML', 'CSS'] },
]
