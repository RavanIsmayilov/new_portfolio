import { RotateCcw, X } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { IconButton } from '@/components/ui/icon-button';

type ChatHeaderProps = {
  onReset: () => void;
  onClose: () => void;
};

export function ChatHeader({ onReset, onClose }: ChatHeaderProps) {
  const t = useTranslations('chat');

  return (
    <header className="flex items-center pt-2">
      <h2 className="mr-auto font-medium">{t('name')}</h2>
      <IconButton label={t('reset')} onClick={onReset}>
        <RotateCcw aria-hidden size={16} strokeWidth={1.5} />
      </IconButton>
      <IconButton label={t('close')} onClick={onClose}>
        <X aria-hidden size={18} strokeWidth={1.5} />
      </IconButton>
    </header>
  );
}
