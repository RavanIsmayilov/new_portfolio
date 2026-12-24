import 'server-only';
import { google } from '@ai-sdk/google';

export const chatModel = google('gemini-3.1-flash-lite');

export const isChatEnabled = Boolean(process.env.GOOGLE_GENERATIVE_AI_API_KEY);
