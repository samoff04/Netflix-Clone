import express from "express";
import helmet from "helmet";
import cors from "cors";
import morgan from "morgan";
import { env } from "./config/env.js";
import { redis } from "./config/redis.js";
import { globalLimiter } from "./middleware/rateLimiter.js";
import { errorHandler } from "./middleware/errorHandler.js";
import moviesRouter from "./routes/movies.js";
import watchlistRouter from "./routes/watchlist.js";
import profilesRouter from "./routes/profiles.js";
import continueRouter from "./routes/continue.js";

const app = express();

app.use(helmet());
app.use(cors({ origin: env.CLIENT_URL, credentials: true }));
app.use(express.json({ limit: "10kb" }));
app.use(morgan(env.NODE_ENV === "production" ? "combined" : "dev"));
app.use(globalLimiter);

app.get("/health", (_req, res) => res.json({ ok: true, env: env.NODE_ENV }));
app.use("/api/movies", moviesRouter);
app.use("/api/watchlist", watchlistRouter);
app.use("/api/profiles", profilesRouter);
app.use("/api/continue", continueRouter);
app.use(errorHandler);

const start = async () => {
  try { await redis.connect(); } catch { console.warn("Running without Redis"); }
  app.listen(Number(env.PORT), () => console.log(`Server on :${env.PORT}`));
};

start();