'use client';

import { clsx } from 'clsx';
import { Sparkle } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { IconButton } from '@/components/ui/icon-button';
import { useChatState } from './chat-provider';

export function ChatToggle() {
  const t = useTranslations('chat');
  const { isOpen, setIsOpen } = useChatState();

  return (
    <IconButton
      label={isOpen ? t('close') : t('open')}
      aria-expanded={isOpen}
      onClick={() => setIsOpen(!isOpen)}
      className={clsx(isOpen && 'text-accent')}
    >
      <Sparkle aria-hidden size={17} strokeWidth={1.5} />
    </IconButton>
  );
}
