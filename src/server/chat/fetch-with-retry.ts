import 'server-only';
import { chatLimits } from '@/config/chat';

async function fetchHeadersInTime(input: RequestInfo | URL, init: RequestInit = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), chatLimits.connectionMs);
  const signals = [init.signal, controller.signal].filter((signal) => !!signal);

  try {
    return await fetch(input, { ...init, signal: AbortSignal.any(signals) });
  } finally {
    clearTimeout(timer);
  }
}

export async function fetchWithRetry(input: RequestInfo | URL, init?: RequestInit) {
  try {
    return await fetchHeadersInTime(input, init);
  } catch (error) {
    if (init?.signal?.aborted) {
      throw error;
    }

    return fetchHeadersInTime(input, init);
  }
}
