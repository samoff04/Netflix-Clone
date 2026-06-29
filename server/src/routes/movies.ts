import { Router } from "express";
import { z } from "zod";
import { authenticate } from "../middleware/auth.js";
import { searchLimiter } from "../middleware/rateLimiter.js";
import { validate } from "../middleware/validate.js";
import { searchMovies, getById, getByTitle, getBatch, CATEGORIES, HERO_IDS } from "../services/omdb.service.js";
import { get, set } from "../config/redis.js";
import type { OmdbSearchResult } from "../types/index.js";

const router = Router();
router.use(authenticate);

router.get("/search", searchLimiter, validate(z.object({
  q: z.string().min(1).max(100),
  page: z.coerce.number().int().min(1).max(100).default(1),
  type: z.enum(["movie", "series", "episode"]).optional(),
}), "query"), async (req, res, next) => {
  try {
    const { q, page, type } = req.query as { q: string; page: string; type?: string };
    const data = await searchMovies(q, Number(page), type);
    res.json(data);
  } catch (e) { next(e); }
});

router.get("/categories", async (_req, res, next) => {
  try {
    const cacheKey = "categories:all";
    const cached = await get(cacheKey);
    if (cached) { res.json(cached); return; }

    const results = await Promise.all(
      CATEGORIES.map(async (cat) => {
        const movies: OmdbSearchResult[] = [];
        for (const s of cat.searches) {
          try {
            const res = await searchMovies(s, 1);
            if (res.Response === "True" && res.Search) {
              movies.push(...res.Search.filter((m) => m.Poster && m.Poster !== "N/A").slice(0, 5));
            }
          } catch { }
        }
        return { ...cat, movies: movies.slice(0, 18) };
      })
    );

    await set(cacheKey, results, 900);
    res.json(results);
  } catch (e) { next(e); }
});

router.get("/hero", async (_req, res, next) => {
  try {
    const randomId = HERO_IDS[Math.floor(Math.random() * HERO_IDS.length)];
    const movie = await getById(randomId);
    res.json(movie);
  } catch (e) { next(e); }
});

router.get("/id/:id", async (req, res, next) => {
  try {
    const movie = await getById(req.params.id);
    res.json(movie);
  } catch (e) { next(e); }
});

router.get("/title/:title", async (req, res, next) => {
  try {
    const movie = await getByTitle(decodeURIComponent(req.params.title), req.query.type as string);
    res.json(movie);
  } catch (e) { next(e); }
});

router.post("/batch", validate(z.object({ ids: z.array(z.string()).min(1).max(20) })), async (req, res, next) => {
  try {
    const movies = await getBatch(req.body.ids);
    res.json(movies);
  } catch (e) { next(e); }
});

export default router;