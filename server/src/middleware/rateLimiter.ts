import rateLimit from "express-rate-limit";

export const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 300,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: "Too many requests" },
});

export const searchLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 40,
  message: { message: "Too many search requests" },
});