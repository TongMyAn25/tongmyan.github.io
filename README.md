# Tong My An — Bilingual Portfolio (v1.1)

React + TypeScript + Vite + React Router + Lucide. Plain CSS. English (default) and Vietnamese.

## Run
```
npm install
npm run dev      # open the address shown (usually http://localhost:5173)
npm run build    # production build into dist/
```
Needs Node.js 18+. First time with Git: `git init && git add . && git commit -m "v1.0"`.

## Where to edit what
| I want to change… | File |
|---|---|
| Name, email, LinkedIn, GitHub, CV links | `src/data/profile.ts` (null = shows "To be added") |
| Project tech lists, repo/demo links | `src/data/projects.ts` (empty tech list or null link = that part is hidden on the page) |
| Skills (no proficiency levels) | `src/data/skills.ts` (the 'Methods' names are in `en.ts`/`vi.ts` under `skills.methods`) |
| Experience dates | `src/data/experience.ts` |
| Any visible text | `src/i18n/en.ts` AND `src/i18n/vi.ts` |
| Colours, fonts, spacing | top of `src/styles.css` (`:root`) |
| Add a project | add to `projects.ts`, then add `items['new-slug']` in both language files |

Vietnamese must match English's structure: TypeScript reports an error if a key is missing.

## Decisions
- English is the default; the choice is saved in the browser (`localStorage`).
- Project pages hide anything without real data. Only the Contact section still shows `<Placeholder />` tags, until real contact details exist.
- CV buttons are disabled ("coming soon") until `profile.cv` holds verified file paths.
- `BrowserRouter` is used. If hosting on GitHub Pages later, we will adjust routing.
- No images yet; real content only. Put them in `src/assets/` when available.

## Revision log
- **v1.1**: refined EN/VI wording; skills regrouped into Web development / Database / Methods; project pages no longer show development notes or placeholder links; hero buttons use in-app links; anchor scrolling fixed on mobile and repeat clicks.
- **v1.0**: first version. Restore with `git checkout v1.0`.

## Still to fill in
Contact details, project features (implemented vs planned), Blood Donation technologies/diagrams, repo/demo links, CV files (Stage 3).
