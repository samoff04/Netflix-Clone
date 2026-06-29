import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Trash2 } from "lucide-react";
import { profilesApi } from "@/lib/api";
import { useAuthStore } from "@/store/authStore";
import { useProfileStore } from "@/store/profileStore";
import { ProfileCard } from "@/components/profile/ProfileCard";
import { AvatarPicker } from "@/components/profile/AvatarPicker";
import { Spinner } from "@/components/ui/Spinner";
import type { UserProfile } from "@/types/user";
import { AVATARS } from "@/types/user";
import toast from "react-hot-toast";

export const ManageProfiles = () => {
  const [profiles, setProfiles] = useState<UserProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [editMode, setEditMode] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editTarget, setEditTarget] = useState<UserProfile | null>(null);
  const [name, setName] = useState("");
  const [avatar, setAvatar] = useState(AVATARS[0]);
  const [isKids, setIsKids] = useState(false);
  const [saving, setSaving] = useState(false);
  const { user } = useAuthStore();
  const { setActiveProfile } = useProfileStore();
  const navigate = useNavigate();

  const fetchProfiles = async () => {
    try { setProfiles(await profilesApi.get()); }
    catch { toast.error("Failed to load profiles"); }
    finally { setLoading(false); }
  };

  useEffect(() => { if (user) fetchProfiles(); }, [user]);

  const handleSelect = (p: UserProfile) => { setActiveProfile(p); navigate("/browse"); };

  const openCreate = () => { setName(""); setAvatar(AVATARS[0]); setIsKids(false); setEditTarget(null); setShowForm(true); };
  const openEdit = (p: UserProfile) => { setName(p.name); setAvatar(p.avatar); setIsKids(p.is_kids); setEditTarget(p); setShowForm(true); };

  const handleSave = async () => {
    if (!name.trim()) return;
    setSaving(true);
    try {
      if (editTarget) { await profilesApi.update(editTarget.id, { name, avatar, is_kids: isKids }); toast.success("Profile updated"); }
      else { await profilesApi.create({ name, avatar, is_kids: isKids }); toast.success("Profile created"); }
      setShowForm(false); fetchProfiles();
    } catch (e: unknown) { toast.error(e instanceof Error ? e.message : "Failed"); }
    finally { setSaving(false); }
  };

  const handleDelete = async (id: string) => {
    try { await profilesApi.delete(id); toast.success("Profile deleted"); fetchProfiles(); setShowForm(false); }
    catch { toast.error("Failed to delete"); }
  };

  if (loading) return <div className="min-h-screen bg-[#141414] flex items-center justify-center"><Spinner size="lg" /></div>;

  return (
    <div className="min-h-screen bg-[#141414] flex flex-col items-center justify-center px-4">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center w-full max-w-2xl">
        <h1 className="text-4xl md:text-5xl font-black text-white mb-10">
          {editMode ? "Manage Profiles" : "Who's watching?"}
        </h1>
        <div className="flex flex-wrap justify-center gap-6 mb-10">
          {profiles.map((p) => (
            <ProfileCard key={p.id} profile={p} onSelect={handleSelect} onEdit={openEdit} editMode={editMode} />
          ))}
          {profiles.length < 5 && !editMode && (
            <motion.button onClick={openCreate} whileHover={{ scale: 1.05 }} className="flex flex-col items-center gap-3 group">
              <div className="w-24 h-24 md:w-32 md:h-32 rounded-md border-2 border-zinc-600 group-hover:border-white flex items-center justify-center transition-all">
                <Plus size={36} className="text-zinc-600 group-hover:text-white transition-colors" />
              </div>
              <p className="text-zinc-400 group-hover:text-white text-sm font-medium transition-colors">Add Profile</p>
            </motion.button>
          )}
        </div>
        <button onClick={() => setEditMode(!editMode)}
          className="border border-zinc-500 hover:border-white text-zinc-400 hover:text-white font-semibold px-8 py-2 rounded transition-all text-sm">
          {editMode ? "Done" : "Manage Profiles"}
        </button>
      </motion.div>

      <AnimatePresence>
        {showForm && (
          <motion.div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 px-4"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.div className="bg-zinc-900 rounded-xl p-7 w-full max-w-md"
              initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 20 }}>
              <h2 className="text-xl font-black text-white mb-5">{editTarget ? "Edit Profile" : "Add Profile"}</h2>
              <AvatarPicker selected={avatar} onSelect={setAvatar} />
              <div className="mt-5 flex flex-col gap-4">
                <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Profile name"
                  className="w-full px-4 py-3 bg-zinc-800 border border-zinc-700 rounded text-white placeholder-zinc-500 focus:outline-none focus:border-zinc-400 text-sm" />
                <label className="flex items-center gap-2 cursor-pointer text-sm text-zinc-300">
                  <input type="checkbox" checked={isKids} onChange={(e) => setIsKids(e.target.checked)} className="accent-red-600" />
                  Kids profile
                </label>
                <div className="flex gap-3">
                  <button onClick={handleSave} disabled={saving}
                    className="flex-1 flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 disabled:opacity-60 text-white font-bold py-2.5 rounded transition-colors text-sm">
                    {saving ? <Spinner size="sm" /> : (editTarget ? "Save" : "Create")}
                  </button>
                  <button onClick={() => setShowForm(false)}
                    className="flex-1 border border-zinc-600 hover:border-white text-zinc-300 hover:text-white font-bold py-2.5 rounded transition-colors text-sm">
                    Cancel
                  </button>
                </div>
                {editTarget && (
                  <button onClick={() => handleDelete(editTarget.id)}
                    className="w-full flex items-center justify-center gap-2 border border-red-800 hover:border-red-500 text-red-400 hover:text-red-300 py-2 rounded transition-colors text-sm">
                    <Trash2 size={15} /> Delete Profile
                  </button>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};