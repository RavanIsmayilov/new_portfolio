import type { ChatStatus, UIMessage } from 'ai';
import { useTranslations } from 'next-intl';
import { ChatMessage } from './chat-message';
import { hasFailed } from './message-text';

type ChatMessagesProps = {
  messages: UIMessage[];
  status: ChatStatus;
};

export function ChatMessages({ messages, status }: ChatMessagesProps) {
  const t = useTranslations('chat');

  return (
    <div className="flex grow flex-col-reverse overflow-y-auto overscroll-contain">
      <div role="log" className="mb-auto flex flex-col gap-5 py-6">
        {messages.map((message) => (
          <ChatMessage key={message.id} message={message} />
        ))}
        {status === 'submitted' && <p className="text-muted">{t('thinking')}</p>}
        {hasFailed(messages, status) && <p className="text-accent">{t('error')}</p>}
      </div>
    </div>
  );
}
