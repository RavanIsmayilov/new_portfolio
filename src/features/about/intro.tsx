import { useTranslations } from 'next-intl';

const paragraphs = ['summary', 'path', 'location'] as const;

export function Intro() {
  const t = useTranslations('about.intro');

  return (
    <div className="space-y-3 text-body">
      {paragraphs.map((key) => (
        <p key={key}>{t(key)}</p>
      ))}
    </div>
  );
}
