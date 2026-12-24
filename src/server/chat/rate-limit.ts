import 'server-only';
import { chatLimits } from '@/config/chat';

const visits = new Map<string, number[]>();

export function isAllowed(client: string, now = Date.now()) {
  const windowStart = now - chatLimits.windowMs;

  for (const [key, times] of visits) {
    if ((times.at(-1) ?? 0) < windowStart) {
      visits.delete(key);
    }
  }

  const recent = (visits.get(client) ?? []).filter((time) => time >= windowStart);

  if (recent.length >= chatLimits.requestsPerWindow) {
    return false;
  }

  visits.set(client, [...recent, now]);
  return true;
}
