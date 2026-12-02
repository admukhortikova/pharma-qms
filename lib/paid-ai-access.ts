import { timingSafeEqual } from 'node:crypto';

// Public browser requests always receive demo responses. Paid requests need
// explicit server configuration AND a private bearer token.
export function canUsePaidAI(request: Request): boolean {
  if (process.env.ENABLE_PAID_AI !== 'true') return false;
  const secret = process.env.AI_ADMIN_TOKEN;
  if (!secret || secret.length < 32 || !process.env.OPENROUTER_API_KEY) return false;
  const supplied = request.headers.get('authorization') ?? '';
  const expected = `Bearer ${secret}`;
  const a = Buffer.from(supplied);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}
