import {
  convertToModelMessages,
  createUIMessageStreamResponse,
  streamText,
  toUIMessageStream,
} from 'ai';
import { chatLimits } from '@/config/chat';
import { chatInstructions } from '@/server/chat/instructions';
import { chatModel, isChatEnabled } from '@/server/chat/model';
import { parseMessages } from '@/server/chat/parse-messages';
import { isAllowed } from '@/server/chat/rate-limit';

export const maxDuration = 30;

export async function POST(request: Request) {
  const client = request.headers.get('x-real-ip') ?? 'local';

  if (!isChatEnabled) {
    return new Response(null, { status: 503 });
  }

  if (request.headers.get('sec-fetch-site') !== 'same-origin') {
    return new Response(null, { status: 403 });
  }

  if (!isAllowed(client)) {
    return new Response(null, { status: 429 });
  }

  const messages = await parseMessages(request);

  if (!messages) {
    return new Response(null, { status: 400 });
  }

  const result = streamText({
    model: chatModel,
    instructions: chatInstructions,
    messages: await convertToModelMessages(messages),
    maxOutputTokens: chatLimits.outputTokens,
    timeout: { firstChunkMs: chatLimits.silenceMs, chunkMs: chatLimits.silenceMs },
  });

  return createUIMessageStreamResponse({
    stream: toUIMessageStream({ stream: result.stream }),
  });
}
