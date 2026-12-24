import 'server-only';
import { createGoogle } from '@ai-sdk/google';
import { fetchWithRetry } from './fetch-with-retry';

const google = createGoogle({ fetch: fetchWithRetry });

export const chatModel = google('gemini-3.1-flash-lite');

export const isChatEnabled = Boolean(process.env.GOOGLE_GENERATIVE_AI_API_KEY);
