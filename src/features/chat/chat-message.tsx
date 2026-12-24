import type { UIMessage } from 'ai';
import { clsx } from 'clsx';

export function ChatMessage({ message }: { message: UIMessage }) {
  const text = message.parts
    .filter((part) => part.type === 'text')
    .map((part) => part.text)
    .join('');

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
