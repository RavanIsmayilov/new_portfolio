import { CornerDownRight } from 'lucide-react';
import { useTranslations } from 'next-intl';

const suggestions = ['stack', 'project', 'experience'] as const;

export function ChatWelcome({ onSelect }: { onSelect: (question: string) => void }) {
  const t = useTranslations('chat');

  return (
    <div className="mt-auto pb-6">
      <p className="pb-3 font-serif text-xl">{t('greeting')}</p>
      {suggestions.map((key) => (
        <button
          key={key}
          type="button"
          onClick={() => onSelect(t(`suggestions.${key}`))}
          className="flex min-h-11 w-full cursor-pointer items-center gap-2 text-left text-muted transition-colors hover:text-accent"
        >
          <CornerDownRight aria-hidden size={14} strokeWidth={1.5} className="shrink-0" />
          {t(`suggestions.${key}`)}
        </button>
      ))}
    </div>
  );
}
