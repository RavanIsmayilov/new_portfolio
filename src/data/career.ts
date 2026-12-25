export const experience = [
  { key: 'bir', company: 'Bir ecosystem', from: '10/2026', to: null },
  { key: 'ayes', company: 'Ayes.az', from: '01/2026', to: '08/2026' },
  { key: 'qss', company: 'QSS Analytics', from: '08/2025', to: '02/2026' },
  { key: 'nummix', company: 'Nummix.az', from: '10/2025', to: '12/2025' },
  { key: 'hubpoint', company: 'Hubpoint.ai', from: '09/2025', to: '12/2025' },
  { key: 'atl', company: 'ATL Academy', from: '07/2025', to: '12/2025' },
  { key: 'turingsec', company: 'TuringSec', from: '10/2024', to: '02/2025' },
  { key: 'coders', company: 'Coders Azerbaijan', from: '06/2024', to: '10/2024' },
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
