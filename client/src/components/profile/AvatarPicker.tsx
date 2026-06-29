import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { AVATARS } from "@/types/user";

export const AvatarPicker = ({ selected, onSelect }: { selected: string; onSelect: (url: string) => void }) => (
  <div className="grid grid-cols-3 gap-3">
    {AVATARS.map((url, i) => (
      <motion.button key={i} onClick={() => onSelect(url)} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
        className={`relative aspect-square rounded-lg overflow-hidden border-2 transition-all ${selected === url ? "border-white" : "border-transparent"}`}>
        <img src={url} alt={`Avatar ${i + 1}`} className="w-full h-full object-cover bg-zinc-800" />
        {selected === url && (
          <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
            <Check size={22} className="text-white" />
          </div>
        )}
      </motion.button>
    ))}
  </div>
);