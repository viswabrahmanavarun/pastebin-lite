import { redis } from "./db";
import { getNowMs } from "./time";

export type Paste = {
  id: string;
  content: string;
  created_at: number;
  expires_at: number | null;
  max_views: number | null;
  views: number;
};

const PREFIX = "paste:";

export async function createPaste(params: {
  content: string;
  ttlSeconds?: number;
  maxViews?: number;
}) {
  const id = crypto.randomUUID();
  const now = getNowMs();

  const paste: Paste = {
    id,
    content: params.content,
    created_at: now,
    expires_at:
      params.ttlSeconds != null ? now + params.ttlSeconds * 1000 : null,
    max_views: params.maxViews ?? null,
    views: 0,
  };

  await redis.set(PREFIX + id, paste);
  return paste;
}

export async function fetchPaste(
  id: string,
  req?: { headers?: { get(name: string): string | null } }
): Promise<
  | {
      paste: Paste;
      remainingViews: number | null;
    }
  | null
> {
  const key = PREFIX + id;
  const paste = await redis.get<Paste>(key);
  if (!paste) return null;

  const now = getNowMs(req);

  if (paste.expires_at !== null && now >= paste.expires_at) {
    await redis.del(key);
    return null;
  }

  if (paste.max_views !== null && paste.views >= paste.max_views) {
    await redis.del(key);
    return null;
  }

  paste.views += 1;
  await redis.set(key, paste);

  return {
    paste,
    remainingViews:
      paste.max_views !== null
        ? Math.max(paste.max_views - paste.views, 0)
        : null,
  };
}
