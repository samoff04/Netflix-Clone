import Redis from "ioredis";
import { env } from "./env.js";

export const redis = new Redis(env.REDIS_URL, {
  lazyConnect: true,
  maxRetriesPerRequest: 2,
  retryStrategy: (times) => (times > 3 ? null : times * 300),
});

redis.on("connect", () => console.log("Redis connected"));
redis.on("error", (e) => console.warn("Redis:", e.message));

export const get = async <T>(key: string): Promise<T | null> => {
  try {
    const v = await redis.get(key);
    return v ? (JSON.parse(v) as T) : null;
  } catch { return null; }
};

export const set = async (key: string, val: unknown, ttl = 600) => {
  try { await redis.setex(key, ttl, JSON.stringify(val)); } catch { }
};

export const del = async (key: string) => {
  try { await redis.del(key); } catch { }
};