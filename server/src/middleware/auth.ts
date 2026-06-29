import type { Response, NextFunction } from "express";
import type { AuthRequest } from "../types/index.js";
import { supabase } from "../config/supabase.js";

export const authenticate = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  const header = req.headers.authorization;
  if (!header?.startsWith("Bearer ")) {
    res.status(401).json({ message: "Unauthorized" });
    return;
  }
  const token = header.split(" ")[1];
  const { data: { user }, error } = await supabase.auth.getUser(token);
  if (error || !user) {
    res.status(401).json({ message: "Invalid token" });
    return;
  }
  req.userId = user.id;
  next();
};