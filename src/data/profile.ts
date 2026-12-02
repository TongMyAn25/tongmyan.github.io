
import portrait from '../assets/profile-portrait.jpeg'

// All personal information lives here.
export const profile = {
  name: 'Tong My An',

  // Profile photo.
  portrait,

  // Information shown beside the portrait.
  info: {
    en: {
      university: 'National Economics University (NEU)',
      major: 'Information Technology',
      year: 'Third-year student',
      location: 'Hanoi, Vietnam',
      objective: 'IT internship',
    },
    vi: {
      university: 'Đại học Kinh tế Quốc dân (NEU)',
      major: 'Công nghệ thông tin',
      year: 'Sinh viên năm ba',
      location: 'Hà Nội, Việt Nam',
      objective: 'Thực tập CNTT',
    },
  },

  // Contact details.
  email: null as string | null,
  linkedin: null as string | null,
  github: null as string | null,

  // CV files in the public folder.
  cv: {
    en: '/CV_Tong_My_An_EN.pdf',
    vi: '/CV_Tong_My_An_VI.pdf',
  },
}
