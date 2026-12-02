# Tong My An — Bilingual Portfolio (v1.2.2)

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
- Anything without real data is hidden, never shown as "To be added": project links and technologies, and Contact rows (email, LinkedIn, GitHub) appear only once a value is set in `src/data/profile.ts`.
- CV buttons are disabled ("coming soon") until `profile.cv` holds verified file paths.
- `BrowserRouter` is used. If hosting on GitHub Pages later, we will adjust routing.
- Images: the only image is your own portrait, `src/assets/profile-portrait.jpeg` (never edited; the 4:5 crop is CSS only). No stock photos. Add other real images to `src/assets/`.

## Revision log
- **v1.2.2**: Vietnamese intro and Contact intro reworded ("thực tập trong lĩnh vực CNTT"); empty Contact rows hidden instead of showing placeholders; README corrected.
- **v1.2.1**: portrait added to the Hero (4:5 CSS crop of the untouched original photo) with a personal-information list; personal info now lives in `src/data/profile.ts` in both languages.
- **v1.2**: Blood Donation project removed; NEU STORE page expanded (overview, team functionality, my contributions, full technology tags); About, Skills (4 categories) and both languages updated; Coming Soon CV area in Contact; routing fallback files for hosting.
- **v1.1**: refined EN/VI wording; skills regrouped into Web development / Database / Methods; project pages no longer show development notes or placeholder links; hero buttons use in-app links; anchor scrolling fixed on mobile and repeat clicks.
- **v1.0**: first version. Restore with `git checkout v1.0`.

## Still to fill in
Contact details, NEU STORE repo/demo links or screenshots, education dates, tutoring details, CV files (Stage 3).

## Activating the CV buttons later
1. Create `public/cv/` and add the verified `CV_Tong_My_An_EN.pdf` and/or `CV_Tong_My_An_VI.pdf`.
2. In `src/data/profile.ts` set `cv.en` to `'/cv/CV_Tong_My_An_EN.pdf'` (and `cv.vi` likewise).
That button becomes a download link automatically; until then it stays disabled as "Coming soon".

## Hosting note
Project pages like `/projects/neu-store` work in `npm run dev` and `npm run preview`. On Netlify (`public/_redirects`) and Vercel (`vercel.json`) the fallback is included. GitHub Pages needs a different setup; ask before using it.

## Changing the portrait
Replace `src/assets/profile-portrait.jpeg` with another photo of the same name. The 4:5 crop is CSS only (`.portrait img` in `styles.css`; adjust `object-position` to move the crop). The original file is never altered.
