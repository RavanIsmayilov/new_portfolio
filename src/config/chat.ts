export const chatLimits = {
  messageLength: 500,
  historyLength: 10,
  outputTokens: 500,
  requestsPerWindow: 12,
  windowMs: 10 * 60 * 1000,
} as const;
