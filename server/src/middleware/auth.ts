import type { Response, NextFunction } from "express";
import type { AuthRequest } from "../types/index.js";
import { supabase } from "../config/supabase.js";

export const authenticate = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    const header = req.headers.authorization;

    if (!header || !header.startsWith("Bearer ")) {
      res.status(401).json({ message: "Unauthorized" });
      return;
    }

    const token = header.split(" ")[1];

    if (!token || token === "undefined" || token === "null") {
      res.status(401).json({ message: "Unauthorized" });
      return;
    }

    const { data: { user }, error } = await supabase.auth.getUser(token);

    if (error || !user) {
      console.error("Auth error:", error?.message);
      res.status(401).json({ message: "Invalid token" });
      return;
    }

    req.userId = user.id;
    next();
  } catch (err) {
    console.error("Auth middleware error:", err);
    res.status(401).json({ message: "Unauthorized" });
  }
};