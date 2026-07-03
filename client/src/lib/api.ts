import axios from "axios";
import { supabase } from "./supabase";
import type { OmdbMovie, OmdbSearchResult, MovieCategory, WatchlistItem, ContinueItem } from "@/types/movie";
import type { UserProfile } from "@/types/user";

const http = axios.create({
  baseURL: "/api",
  timeout: 15000,
});

http.interceptors.request.use(async (config) => {
  try {
    const { data: { session } } = await supabase.auth.getSession();
    if (session?.access_token) {
      config.headers.Authorization = `Bearer ${session.access_token}`;
    } else {
      const { data: { session: refreshed } } = await supabase.auth.refreshSession();
      if (refreshed?.access_token) {
        config.headers.Authorization = `Bearer ${refreshed.access_token}`;
      }
    }
  } catch (e) {
    console.error("Auth token error:", e);
  }
  return config;
});

http.interceptors.response.use(
  (r) => r,
  (e) => {
    console.error("API error:", e.response?.status, e.response?.data);
    return Promise.reject(new Error(e.response?.data?.message ?? e.message ?? "Request failed"));
  }
);

export const moviesApi = {
  search: (q: string, page = 1, type?: string) =>
    http.get<{ Search: OmdbSearchResult[]; totalResults: string; Response: string }>("/movies/search", { params: { q, page, type } }).then((r) => r.data),
  categories: () =>
    http.get<MovieCategory[]>("/movies/categories").then((r) => r.data),
  hero: () =>
    http.get<OmdbMovie>("/movies/hero").then((r) => r.data),
  getById: (id: string) =>
    http.get<OmdbMovie>(`/movies/id/${id}`).then((r) => r.data),
  getByTitle: (title: string, type?: string) =>
    http.get<OmdbMovie>(`/movies/title/${encodeURIComponent(title)}`, { params: { type } }).then((r) => r.data),
  batch: (ids: string[]) =>
    http.post<OmdbMovie[]>("/movies/batch", { ids }).then((r) => r.data),
};

export const watchlistApi = {
  get: (profile_id: string) =>
    http.get<WatchlistItem[]>("/watchlist", { params: { profile_id } }).then((r) => r.data),
  add: (data: { profile_id: string; imdb_id: string; title: string; poster: string; year: string; type: string }) =>
    http.post<WatchlistItem>("/watchlist", data).then((r) => r.data),
  remove: (imdbId: string, profile_id: string) =>
    http.delete(`/watchlist/${imdbId}`, { params: { profile_id } }),
};

export const profilesApi = {
  get: () => http.get<UserProfile[]>("/profiles").then((r) => r.data),
  create: (data: { name: string; avatar: string; is_kids: boolean }) =>
    http.post<UserProfile>("/profiles", data).then((r) => r.data),
  update: (id: string, data: Partial<{ name: string; avatar: string; is_kids: boolean }>) =>
    http.patch<UserProfile>(`/profiles/${id}`, data).then((r) => r.data),
  delete: (id: string) => http.delete(`/profiles/${id}`),
};

export const continueApi = {
  get: (profile_id: string) =>
    http.get<ContinueItem[]>("/continue", { params: { profile_id } }).then((r) => r.data),
  upsert: (data: { profile_id: string; imdb_id: string; title: string; poster: string; year: string; progress: number; duration: number }) =>
    http.post<ContinueItem>("/continue", data).then((r) => r.data),
};