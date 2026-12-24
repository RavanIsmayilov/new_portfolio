const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (vercelHost ? `https://${vercelHost}` : 'http://localhost:3000');

export const contacts = {
  email: 'rvanismayilov70@gmail.com',
  github: 'https://github.com/RavanIsmayilov',
  linkedin: 'https://www.linkedin.com/in/ravanismayilov',
  devto: 'https://dev.to/ravanismayilov',
} as const;

export const navigation = [
  { key: 'work', href: '/' },
  { key: 'archive', href: '/archive' },
  { key: 'about', href: '/about' },
] as const;
