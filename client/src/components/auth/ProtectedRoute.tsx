import { Navigate } from "react-router-dom";
import { useAuthStore } from "@/store/authStore";
import { useProfileStore } from "@/store/profileStore";
import { Spinner } from "@/components/ui/Spinner";

export const ProtectedRoute = ({ children, requireProfile = true }: { children: React.ReactNode; requireProfile?: boolean }) => {
  const { user, isLoading } = useAuthStore();
  const { activeProfile } = useProfileStore();

  if (isLoading) return (
    <div className="min-h-screen bg-black flex items-center justify-center">
      <Spinner size="lg" />
    </div>
  );

  if (!user) return <Navigate to="/login" replace />;
  if (requireProfile && !activeProfile) return <Navigate to="/manage-profiles" replace />;
  return <>{children}</>;
};