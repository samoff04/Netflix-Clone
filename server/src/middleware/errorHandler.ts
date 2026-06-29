import type { Request, Response, NextFunction } from "express";

export class AppError extends Error {
  constructor(public message: string, public status = 500) {
    super(message);
  }
}

export const errorHandler = (err: unknown, _req: Request, res: Response, _next: NextFunction): void => {
  if (err instanceof AppError) {
    res.status(err.status).json({ message: err.message });
    return;
  }
  console.error(err);
  res.status(500).json({ message: "Internal server error" });
};