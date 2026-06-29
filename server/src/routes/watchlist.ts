import { Router } from "express";
import { z } from "zod";
import { authenticate } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";
import { getWatchlist, addWatchlist, removeWatchlist } from "../services/watchlist.service.js";
import type { AuthRequest } from "../types/index.js";

const router = Router();
router.use(authenticate);

router.get("/", validate(z.object({ profile_id: z.string().uuid() }), "query"), async (req: AuthRequest, res, next) => {
  try {
    const data = await getWatchlist(req.userId!, req.query.profile_id as string);
    res.json(data);
  } catch (e) { next(e); }
});

router.post("/", validate(z.object({
  profile_id: z.string().uuid(),
  imdb_id: z.string(),
  title: z.string().min(1),
  poster: z.string().default(""),
  year: z.string().default(""),
  type: z.string().default("movie"),
})), async (req: AuthRequest, res, next) => {
  try {
    const { profile_id, ...movie } = req.body;
    const data = await addWatchlist(req.userId!, profile_id, movie);
    res.status(201).json(data);
  } catch (e) { next(e); }
});

router.delete("/:imdbId", validate(z.object({ profile_id: z.string().uuid() }), "query"), async (req: AuthRequest, res, next) => {
  try {
    await removeWatchlist(req.userId!, req.query.profile_id as string, req.params.imdbId);
    res.status(204).send();
  } catch (e) { next(e); }
});

export default router;