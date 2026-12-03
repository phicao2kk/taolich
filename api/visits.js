/**
 * Vercel Serverless Function: /api/visits
 * Increments and returns the global site visit counter.
 *
 * Persistent storage on Vercel:
 * Attach Upstash Redis (or Vercel KV) in Vercel Dashboard -> Storage.
 * It automatically injects KV_REST_API_URL & KV_REST_API_TOKEN
 * (or UPSTASH_REDIS_REST_URL & UPSTASH_REDIS_REST_TOKEN).
 */

const REDIS_KEY = 'doc_reminder:total_visits';

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
  res.setHeader('Pragma', 'no-cache');
  res.setHeader('Expires', '0');

  if (req.method !== 'GET' && req.method !== 'POST') {
    res.setHeader('Allow', 'GET, POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const redisUrl = (process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL || '').replace(/\/+$/, '');
  const redisToken = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN || '';

  if (redisUrl && redisToken) {
    try {
      const cmd = req.query && req.query.peek === '1' ? 'get' : 'incr';
      const upstream = await fetch(`${redisUrl}/${cmd}/${encodeURIComponent(REDIS_KEY)}`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${redisToken}`
        }
      });

      if (!upstream.ok) {
        const text = await upstream.text();
        throw new Error(`Redis REST ${upstream.status}: ${text}`);
      }

      const data = await upstream.json();
      const count = Number(data.result || 0);
      return res.status(200).json({ count, persistent: true });
    } catch (err) {
      console.error('Visit counter Redis error:', err);
      return res.status(500).json({ error: 'Counter backend error' });
    }
  }

  // Fallback when Redis env vars are not attached yet (non-persistent across cold starts)
  if (typeof globalThis.__docReminderVisits !== 'number') {
    globalThis.__docReminderVisits = 0;
  }
  if (!(req.query && req.query.peek === '1')) {
    globalThis.__docReminderVisits += 1;
  }

  return res.status(200).json({
    count: globalThis.__docReminderVisits,
    persistent: false
  });
};
