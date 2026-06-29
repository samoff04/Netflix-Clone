import { useState } from "react";
import { motion } from "framer-motion";
import { Play, Plus, Check, ChevronDown } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useWatchlist } from "@/hooks/useWatchlist";
import { useUIStore } from "@/store/uiStore";
import { moviesApi } from "@/lib/api";
import type { OmdbSearchResult } from "@/types/movie";

const PLACEHOLDER = "https://via.placeholder.com/200x300/141414/e50914?text=N/A";

export const MovieCard = ({ movie, index }: { movie: OmdbSearchResult; index?: number }) => {
  const [hovered, setHovered] = useState(false);
  const navigate = useNavigate();
  const { add, remove, isInList } = useWatchlist();
  const { openModal } = useUIStore();
  const inList = isInList(movie.imdbID);
  const poster = movie.Poster && movie.Poster !== "N/A" ? movie.Poster : PLACEHOLDER;

  const handleInfo = async () => {
    try { openModal(await moviesApi.getById(movie.imdbID)); } catch { }
  };

  return (
    <motion.div
      className="relative flex-shrink-0 cursor-pointer"
      style={{ width: "clamp(140px, 15vw, 200px)" }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      whileHover={{ scale: 1.08, zIndex: 20 }}
      transition={{ duration: 0.2 }}
    >
      {index !== undefined && (
        <div className="absolute -left-4 bottom-0 text-[80px] font-black leading-none text-zinc-800 select-none z-0"
          style={{ WebkitTextStroke: "2px #3f3f46" }}>
          {index + 1}
        </div>
      )}
      <div className="relative rounded-md overflow-hidden bg-zinc-900 z-10" style={{ aspectRatio: "2/3" }}>
        <img src={poster} alt={movie.Title} className="w-full h-full object-cover" loading="lazy" />
        <motion.div
          className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent flex flex-col justify-end p-2.5"
          initial={{ opacity: 0 }} animate={{ opacity: hovered ? 1 : 0 }} transition={{ duration: 0.18 }}
        >
          <p className="text-white text-xs font-semibold leading-tight mb-1.5 line-clamp-2">{movie.Title}</p>
          <div className="flex items-center gap-1.5">
            <button onClick={() => navigate(`/watch/${movie.imdbID}`)}
              className="w-7 h-7 bg-white rounded-full flex items-center justify-center hover:bg-zinc-200 transition-colors flex-shrink-0">
              <Play size={13} className="text-black fill-black ml-0.5" />
            </button>
            <button
              onClick={() => inList ? remove(movie.imdbID) : add(movie)}
              className="w-7 h-7 border-2 border-zinc-400 rounded-full flex items-center justify-center hover:border-white transition-colors flex-shrink-0">
              {inList ? <Check size={13} className="text-white" /> : <Plus size={13} className="text-white" />}
            </button>
            <button onClick={handleInfo}
              className="w-7 h-7 border-2 border-zinc-400 rounded-full flex items-center justify-center hover:border-white transition-colors flex-shrink-0 ml-auto">
              <ChevronDown size={13} className="text-white" />
            </button>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};