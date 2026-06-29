import type { Request, Response, NextFunction } from "express";
import { ZodSchema } from "zod";

export const validate = (schema: ZodSchema, from: "body" | "query" | "params" = "body") =>
  (req: Request, res: Response, next: NextFunction): void => {
    const result = schema.safeParse(req[from]);
    if (!result.success) {
      res.status(400).json({ message: "Validation error", errors: result.error.flatten().fieldErrors });
      return;
    }
    req[from] = result.data;
    next();
  };