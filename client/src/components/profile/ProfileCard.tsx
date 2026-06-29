import { motion } from "framer-motion";
import { Pencil } from "lucide-react";
import type { UserProfile } from "@/types/user";

interface Props {
  profile: UserProfile;
  onSelect?: (p: UserProfile) => void;
  onEdit?: (p: UserProfile) => void;
  editMode?: boolean;
}

export const ProfileCard = ({ profile, onSelect, onEdit, editMode }: Props) => (
  <motion.div className="flex flex-col items-center gap-3 cursor-pointer group" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
    onClick={() => !editMode && onSelect?.(profile)}>
    <div className="relative">
      <div className="w-24 h-24 md:w-32 md:h-32 rounded-md overflow-hidden border-2 border-transparent group-hover:border-white transition-all">
        <img src={profile.avatar} alt={profile.name} className="w-full h-full object-cover bg-zinc-800" />
      </div>
      {profile.is_kids && (
        <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-amber-500 text-black text-xs font-bold px-2 py-0.5 rounded whitespace-nowrap">
          KIDS
        </div>
      )}
      {editMode && (
        <button onClick={(e) => { e.stopPropagation(); onEdit?.(profile); }}
          className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity rounded-md">
          <Pencil size={22} className="text-white" />
        </button>
      )}
    </div>
    <p className="text-zinc-400 group-hover:text-white transition-colors text-sm font-medium">{profile.name}</p>
  </motion.div>
);