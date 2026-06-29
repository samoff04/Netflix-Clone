import { Router } from "express";
import { z } from "zod";
import { authenticate } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";
import { getContinue, upsertContinue } from "../services/continue.service.js";
import type { AuthRequest } from "../types/index.js";

const router = Router();
router.use(authenticate);

router.get("/", validate(z.object({ profile_id: z.string().uuid() }), "query"), async (req: AuthRequest, res, next) => {
  try { res.json(await getContinue(req.userId!, req.query.profile_id as string)); } catch (e) { next(e); }
});

router.post("/", validate(z.object({
  profile_id: z.string().uuid(),
  imdb_id: z.string(),
  title: z.string(),
  poster: z.string().default(""),
  year: z.string().default(""),
  progress: z.number().min(0),
  duration: z.number().min(0),
})), async (req: AuthRequest, res, next) => {
  try {
    const { profile_id, ...payload } = req.body;
    res.json(await upsertContinue(req.userId!, profile_id, payload));
  } catch (e) { next(e); }
});

export default router;