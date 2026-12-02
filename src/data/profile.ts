// Personal facts. Use null for anything not yet provided: the site shows a marked placeholder.
export const profile = {
  name: 'Tong My An',
  university: 'National Economics University (NEU)',
  city: 'Hanoi, Vietnam',
  email: null as string | null,     // e.g. 'you@example.com'
  linkedin: null as string | null,  // full URL
  github: null as string | null,    // full URL
  // CV buttons stay inactive until the verified files exist (Stage 3).
  cv: { en: null as string | null, vi: null as string | null }, // activate later: put the PDF in public/cv/ and set e.g. '/cv/CV_Tong_My_An_EN.pdf'
}
