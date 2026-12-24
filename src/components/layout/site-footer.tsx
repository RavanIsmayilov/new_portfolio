import { useTranslations } from 'next-intl';
import { Container } from '@/components/ui/container';
import { ExternalLink } from '@/components/ui/external-link';
import { contacts } from '@/config/site';

const profiles = [
  { name: 'GitHub', href: contacts.github },
  { name: 'LinkedIn', href: contacts.linkedin },
  { name: 'Dev.to', href: contacts.devto },
];

export function SiteFooter() {
  const t = useTranslations('footer');

  return (
    <footer className="mt-32 pb-12">
      <Container>
        <p className="font-serif text-section">{t('title')}</p>
        <a
          href={`mailto:${contacts.email}`}
          className="mt-3 inline-flex min-h-11 items-center break-all text-accent underline underline-offset-4"
        >
          {contacts.email}
        </a>
        <ul className="mt-10 flex flex-wrap gap-x-6">
          {profiles.map(({ name, href }) => (
            <li key={name}>
              <ExternalLink href={href}>{name}</ExternalLink>
            </li>
          ))}
        </ul>
      </Container>
    </footer>
  );
}
