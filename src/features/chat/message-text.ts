import type { ChatStatus, UIMessage } from 'ai';

export function messageText({ parts }: UIMessage) {
  return parts.map((part) => (part.type === 'text' ? part.text : '')).join('');
}

export function hasFailed(messages: UIMessage[], status: ChatStatus) {
  const last = messages.at(-1);
  const isUnanswered = !last || last.role === 'user' || !messageText(last);

  return status === 'error' || (status === 'ready' && isUnanswered);
}
