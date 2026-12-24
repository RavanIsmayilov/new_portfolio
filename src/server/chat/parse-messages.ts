import 'server-only';
import { safeValidateUIMessages, type UIMessage } from 'ai';
import { z } from 'zod';
import { chatLimits } from '@/config/chat';

const textPart = z.object({
  type: z.literal('text'),
  text: z.string().max(chatLimits.outputTokens * 8),
});

const requestSchema = z.object({
  messages: z
    .array(
      z.object({
        id: z.string(),
        role: z.enum(['user', 'assistant']),
        parts: z.array(z.looseObject({ type: z.string() })).max(20),
      }),
    )
    .min(1)
    .max(200),
});

function keepText({
  id,
  role,
  parts,
}: z.infer<typeof requestSchema>['messages'][number]) {
  return {
    id,
    role,
    parts: parts.flatMap((part) => textPart.safeParse(part).data ?? []),
  };
}

function isQuestion(message: UIMessage | undefined) {
  const length = message?.parts.reduce(
    (total, part) => total + (part.type === 'text' ? part.text.length : 0),
    0,
  );

  return message?.role === 'user' && !!length && length <= chatLimits.messageLength;
}

export async function parseMessages(request: Request) {
  const body = requestSchema.safeParse(await request.json().catch(() => null));

  if (!body.success) {
    return null;
  }

  const recent = body.data.messages.slice(-chatLimits.historyLength).map(keepText);
  const messages = recent.filter(({ parts }) => parts.length > 0);
  const result = await safeValidateUIMessages({ messages });

  return result.success && isQuestion(result.data.at(-1)) ? result.data : null;
}
