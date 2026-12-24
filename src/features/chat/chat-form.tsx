import { ArrowUp } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useEffect, useRef, useState } from 'react';
import { IconButton } from '@/components/ui/icon-button';
import { chatLimits } from '@/config/chat';

type ChatFormProps = {
  isBusy: boolean;
  onSend: (text: string) => void;
};

export function ChatForm({ isBusy, onSend }: ChatFormProps) {
  const t = useTranslations('chat');
  const inputRef = useRef<HTMLInputElement>(null);
  const [text, setText] = useState('');
  const canSend = !isBusy && text.trim().length > 0;

  useEffect(() => inputRef.current?.focus(), []);

  function submit() {
    if (canSend) {
      onSend(text.trim());
      setText('');
    }
  }

  return (
    <form action={submit} className="pb-3">
      <div className="flex items-center bg-field pr-1 pl-3">
        <input
          ref={inputRef}
          value={text}
          onChange={(event) => setText(event.target.value)}
          maxLength={chatLimits.messageLength}
          aria-label={t('placeholder')}
          placeholder={t('placeholder')}
          className="min-h-11 min-w-0 grow bg-transparent text-base outline-none placeholder:text-muted lg:text-ui"
        />
        <IconButton type="submit" label={t('send')} disabled={!canSend}>
          <ArrowUp aria-hidden size={17} strokeWidth={1.5} />
        </IconButton>
      </div>
      <p className="pt-2 text-muted text-xs">{t('note')}</p>
    </form>
  );
}
