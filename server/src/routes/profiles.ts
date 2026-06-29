import { Router } from "express";
import { z } from "zod";
import { authenticate } from "../middleware/auth.js";
import { validate } from "../middleware/validate.js";
import { getProfiles, createProfile, updateProfile, deleteProfile } from "../services/profile.service.js";
import type { AuthRequest } from "../types/index.js";

const router = Router();
router.use(authenticate);

router.get("/", async (req: AuthRequest, res, next) => {
  try { res.json(await getProfiles(req.userId!)); } catch (e) { next(e); }
});

router.post("/", validate(z.object({
  name: z.string().min(1).max(50),
  avatar: z.string().url(),
  is_kids: z.boolean().default(false),
})), async (req: AuthRequest, res, next) => {
  try {
    const { name, avatar, is_kids } = req.body;
    res.status(201).json(await createProfile(req.userId!, name, avatar, is_kids));
  } catch (e) { next(e); }
});

router.patch("/:id", validate(z.object({
  name: z.string().min(1).max(50).optional(),
  avatar: z.string().url().optional(),
  is_kids: z.boolean().optional(),
})), async (req: AuthRequest, res, next) => {
  try { res.json(await updateProfile(req.userId!, req.params.id, req.body)); } catch (e) { next(e); }
});

router.delete("/:id", async (req: AuthRequest, res, next) => {
  try { await deleteProfile(req.userId!, req.params.id); res.status(204).send(); } catch (e) { next(e); }
});

export default router;