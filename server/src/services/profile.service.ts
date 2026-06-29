import { supabase } from "../config/supabase.js";
import { AppError } from "../middleware/errorHandler.js";

export const getProfiles = async (userId: string) => {
  const { data, error } = await supabase
    .from("user_profiles")
    .select("*")
    .eq("user_id", userId)
    .order("created_at");
  if (error) throw new AppError(error.message);
  return data;
};

export const createProfile = async (userId: string, name: string, avatar: string, isKids: boolean) => {
  const existing = await getProfiles(userId);
  if (existing.length >= 5) throw new AppError("Max 5 profiles allowed", 400);
  const { data, error } = await supabase
    .from("user_profiles")
    .insert({ user_id: userId, name, avatar, is_kids: isKids })
    .select()
    .single();
  if (error) throw new AppError(error.message);
  return data;
};

export const updateProfile = async (userId: string, id: string, updates: { name?: string; avatar?: string; is_kids?: boolean }) => {
  const { data, error } = await supabase
    .from("user_profiles")
    .update(updates)
    .eq("id", id)
    .eq("user_id", userId)
    .select()
    .single();
  if (error) throw new AppError(error.message);
  if (!data) throw new AppError("Profile not found", 404);
  return data;
};

export const deleteProfile = async (userId: string, id: string) => {
  const { error } = await supabase
    .from("user_profiles")
    .delete()
    .eq("id", id)
    .eq("user_id", userId);
  if (error) throw new AppError(error.message);
};