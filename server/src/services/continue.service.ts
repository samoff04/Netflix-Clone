import { supabase } from "../config/supabase.js";
import { AppError } from "../middleware/errorHandler.js";

export const getContinue = async (userId: string, profileId: string) => {
  const { data, error } = await supabase
    .from("continue_watching")
    .select("*")
    .eq("user_id", userId)
    .eq("profile_id", profileId)
    .order("watched_at", { ascending: false })
    .limit(20);
  if (error) throw new AppError(error.message);
  return data;
};

export const upsertContinue = async (userId: string, profileId: string, payload: {
  imdb_id: string; title: string; poster: string; year: string; progress: number; duration: number;
}) => {
  const { data, error } = await supabase
    .from("continue_watching")
    .upsert(
      { user_id: userId, profile_id: profileId, ...payload, watched_at: new Date().toISOString() },
      { onConflict: "profile_id,imdb_id" }
    )
    .select()
    .single();
  if (error) throw new AppError(error.message);
  return data;
};