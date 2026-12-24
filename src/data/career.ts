export const experience = [
  { key: 'bir', company: 'Bir ecosystem', period: '09/2026 – 12/2026' },
  { key: 'ayes', company: 'Ayes.az', period: '01/2026 – 08/2026' },
  { key: 'qss', company: 'QSS Analytics', period: '08/2025 – 02/2026' },
  { key: 'nummix', company: 'Nummix.az', period: '10/2025 – 12/2025' },
  { key: 'atl', company: 'ATL Academy', period: '07/2025 – 12/2025' },
  { key: 'coders', company: 'Coders Azerbaijan', period: '06/2024 – 10/2024' },
] as const;

export const education = ['master', 'bachelor'] as const;

export const achievements = [
  { key: 'banktech', place: 1 },
  { key: 'sustainable', place: 2 },
  { key: 'taghiyev', place: 2 },
  { key: 'secure', place: 2 },
  { key: 'green', place: 4 },
] as const;

export const skills = [
  {
    key: 'frontend',
    items: ['React', 'Next.js', 'Angular', 'TypeScript', 'RxJS', 'Tailwind CSS'],
  },
  {
    key: 'backend',
    items: ['.NET', 'Spring Boot', 'NestJS', 'FastAPI', 'PostgreSQL', 'Redis'],
  },
  {
    key: 'mobile',
    items: ['Flutter', 'Dart', 'Kotlin', 'Jetpack Compose', 'React Native'],
  },
  {
    key: 'tools',
    items: ['Docker', 'GitHub Actions', 'Git', 'Postman', 'Figma'],
  },
] as const;
