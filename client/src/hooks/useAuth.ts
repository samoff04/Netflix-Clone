import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/lib/supabase";
import { useAuthStore } from "@/store/authStore";
import { useProfileStore } from "@/store/profileStore";
import toast from "react-hot-toast";

export const useAuth = () => {
  const { user, session, isLoading, setUser, setSession, setLoading, reset } = useAuthStore();
  const { reset: resetProfile } = useProfileStore();
  const navigate = useNavigate();

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session); setUser(session?.user ?? null); setLoading(false);
    });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_e, session) => {
      setSession(session); setUser(session?.user ?? null); setLoading(false);
    });
    return () => subscription.unsubscribe();
  }, []);

  const signUp = async (email: string, password: string, fullName: string) => {
    const { error } = await supabase.auth.signUp({
      email, password, options: { data: { full_name: fullName } },
    });
    if (error) throw error;
    toast.success("Check your email to verify your account");
  };

  const signIn = async (email: string, password: string) => {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw error;
    navigate("/manage-profiles");
  };

  const signOut = async () => {
    await supabase.auth.signOut();
    reset(); resetProfile(); navigate("/");
  };

  return { user, session, isLoading, signUp, signIn, signOut };
};