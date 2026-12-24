import type { UIMessage } from 'ai';
import { clsx } from 'clsx';
import { messageText } from './message-text';

export function ChatMessage({ message }: { message: UIMessage }) {
  const text = messageText(message);

  if (!text) {
    return null;
  }

  return (
    <p
      className={clsx(
        'whitespace-pre-wrap break-words',
        message.role === 'user' && 'ml-10 self-end bg-field px-3 py-2',
      )}
    >
      {text}
    </p>
  );
}
