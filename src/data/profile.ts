import portrait from '../assets/profile-portrait.jpeg'

// All personal information lives here. Use null for anything not yet provided; it is then not displayed.
export const profile = {
  name: 'Tong My An',

  // Profile photo. To change it, replace src/assets/profile-portrait.jpeg (same name) or change the import above.
  portrait,

  // Shown beside the portrait in the Hero section. Edit both languages together.
  info: {
    en: { university: 'National Economics University (NEU)', major: 'Information Technology', year: 'Third-year student', location: 'Hanoi, Vietnam', objective: 'IT internship' },
    vi: { university: 'Đại học Kinh tế Quốc dân (NEU)', major: 'Công nghệ thông tin', year: 'Sinh viên năm ba', location: 'Hà Nội, Việt Nam', objective: 'Thực tập CNTT' },
  },

  // Contact details: only shown when provided.
  email: null as string | null,     // e.g. 'you@example.com'
  linkedin: null as string | null,  // full URL
  github: null as string | null,    // full URL

  // CV buttons stay inactive until the verified files exist (Stage 3).
  cv: { en: null as string | null, vi: null as string | null }, // activate later: put the PDF in public/cv/ and set e.g. '/cv/CV_Tong_My_An_EN.pdf'
}
