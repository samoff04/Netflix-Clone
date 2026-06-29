import axios from "axios";
import { env } from "../config/env.js";
import { get, set } from "../config/redis.js";
import { AppError } from "../middleware/errorHandler.js";
import type { OmdbMovie, OmdbSearchResponse } from "../types/index.js";

const client = axios.create({
  baseURL: "https://www.omdbapi.com",
  params: { apikey: env.OMDB_API_KEY },
  timeout: 8000,
});

export const searchMovies = async (query: string, page = 1, type?: string): Promise<OmdbSearchResponse> => {
  const key = `search:${query}:${page}:${type ?? "all"}`;
  const cached = await get<OmdbSearchResponse>(key);
  if (cached) return cached;
  const { data } = await client.get<OmdbSearchResponse>("", { params: { s: query, page, ...(type && { type }) } });
  if (data.Response === "True") await set(key, data, 600);
  return data;
};

export const getById = async (id: string): Promise<OmdbMovie> => {
  const key = `movie:${id}`;
  const cached = await get<OmdbMovie>(key);
  if (cached) return cached;
  const { data } = await client.get<OmdbMovie>("", { params: { i: id, plot: "full" } });
  if (data.Response === "False") throw new AppError("Movie not found", 404);
  await set(key, data, 3600);
  return data;
};

export const getByTitle = async (title: string, type?: string): Promise<OmdbMovie> => {
  const key = `title:${title}:${type ?? "all"}`;
  const cached = await get<OmdbMovie>(key);
  if (cached) return cached;
  const { data } = await client.get<OmdbMovie>("", { params: { t: title, plot: "full", ...(type && { type }) } });
  if (data.Response === "False") throw new AppError("Movie not found", 404);
  await set(key, data, 3600);
  return data;
};

export const getBatch = async (ids: string[]): Promise<OmdbMovie[]> => {
  const results = await Promise.allSettled(ids.map(getById));
  return results.filter((r): r is PromiseFulfilledResult<OmdbMovie> => r.status === "fulfilled").map((r) => r.value);
};

export const HERO_IDS = [
  "tt0111161", "tt0068646", "tt0468569", "tt0071562",
  "tt1375666", "tt0816692", "tt0110912", "tt0137523",
];

export const CATEGORIES = [
  { id: "trending", title: "Trending Now", searches: ["Avengers", "Batman", "Spider-Man", "Thor"] },
  { id: "action", title: "Action & Adventure", searches: ["John Wick", "Mission Impossible", "Mad Max", "Die Hard"] },
  { id: "drama", title: "Award-Winning Dramas", searches: ["Shawshank Redemption", "Godfather", "Forrest Gump", "Schindler"] },
  { id: "comedy", title: "Comedies", searches: ["Superbad", "Hangover", "Knives Out", "Game Night"] },
  { id: "scifi", title: "Sci-Fi & Fantasy", searches: ["Interstellar", "Dune", "Matrix", "Arrival"] },
  { id: "horror", title: "Horror", searches: ["Get Out", "Hereditary", "It", "Midsommar"] },
  { id: "series", title: "Top TV Shows", searches: ["Breaking Bad", "Stranger Things", "Chernobyl", "Mandalorian"] },
  { id: "animation", title: "Animation", searches: ["Spirited Away", "Spider-Man Into Spider-Verse", "Coco", "Your Name"] },
];