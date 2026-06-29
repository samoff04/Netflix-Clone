import { Routes, Route, Navigate } from "react-router-dom";
import { Landing } from "@/pages/Landing";
import { Login } from "@/pages/Login";
import { Signup } from "@/pages/Signup";
import { Browse } from "@/pages/Browse";
import { Watch } from "@/pages/Watch";
import { SearchPage } from "@/pages/Search";
import { Watchlist } from "@/pages/Watchlist";
import { ManageProfiles } from "@/pages/ManageProfiles";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/manage-profiles" element={<ProtectedRoute requireProfile={false}><ManageProfiles /></ProtectedRoute>} />
      <Route path="/browse" element={<ProtectedRoute><Browse /></ProtectedRoute>} />
      <Route path="/watch/:id" element={<ProtectedRoute><Watch /></ProtectedRoute>} />
      <Route path="/search" element={<ProtectedRoute><SearchPage /></ProtectedRoute>} />
      <Route path="/watchlist" element={<ProtectedRoute><Watchlist /></ProtectedRoute>} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}