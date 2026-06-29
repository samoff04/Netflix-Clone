import { supabase } from "../config/supabase.js";
import { AppError } from "../middleware/errorHandler.js";

export const getWatchlist = async (userId: string, profileId: string) => {
  const { data, error } = await supabase
    .from("watchlist")
    .select("*")
    .eq("user_id", userId)
    .eq("profile_id", profileId)
    .order("added_at", { ascending: false });
  if (error) throw new AppError(error.message);
  return data;
};

export const addWatchlist = async (userId: string, profileId: string, movie: {
  imdb_id: string; title: string; poster: string; year: string; type: string;
}) => {
  const { data, error } = await supabase
    .from("watchlist")
    .insert({ user_id: userId, profile_id: profileId, ...movie })
    .select()
    .single();
  if (error) {
    if (error.code === "23505") throw new AppError("Already in watchlist", 409);
    throw new AppError(error.message);
  }
  return data;
};

export const removeWatchlist = async (userId: string, profileId: string, imdbId: string) => {
  const { error } = await supabase
    .from("watchlist")
    .delete()
    .eq("user_id", userId)
    .eq("profile_id", profileId)
    .eq("imdb_id", imdbId);
  if (error) throw new AppError(error.message);
};