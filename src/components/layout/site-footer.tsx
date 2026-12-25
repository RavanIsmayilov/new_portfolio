import { useTranslations } from 'next-intl';
import { contacts } from '@/config/site';
import { CopyEmail } from './copy-email';

export function SiteFooter() {
  const t = useTranslations('footer');
  const links = [
    { name: 'GitHub', href: contacts.github },
    { name: 'LinkedIn', href: contacts.linkedin },
    { name: 'Dev.to', href: contacts.devto },
  ];

  return (
    <footer className="pt-24 pb-6">
      <ul className="flex flex-wrap gap-x-6 text-muted lg:justify-end lg:gap-x-8">
        <li>
          <CopyEmail
            email={contacts.email}
            labels={{ name: t('email'), copy: t('copyEmail'), copied: t('copied') }}
          />
        </li>
        {links.map(({ name, href }) => (
          <li key={name}>
            <a
              href={href}
              className="flex min-h-11 items-center transition-colors hover:text-accent"
            >
              {name}
            </a>
          </li>
        ))}
      </ul>
    </footer>
  );
}
