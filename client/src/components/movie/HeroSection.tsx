import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Play, Info } from "lucide-react";
import { useUIStore } from "@/store/uiStore";
import type { OmdbMovie } from "@/types/movie";

const PLACEHOLDER = "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=1920&q=80";

export const HeroSection = ({ movie }: { movie: OmdbMovie }) => {
  const navigate = useNavigate();
  const { openModal } = useUIStore();
  const bg = movie.Poster && movie.Poster !== "N/A" ? movie.Poster : PLACEHOLDER;

  return (
    <div className="relative w-full h-[85vh] min-h-[550px] overflow-hidden">
      <img src={bg} alt={movie.Title} className="absolute inset-0 w-full h-full object-cover object-top" />
      <div className="absolute inset-0" style={{ background: "linear-gradient(to right, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.4) 50%, transparent 100%)" }} />
      <div className="absolute inset-0" style={{ background: "linear-gradient(to top, #141414 0%, transparent 40%)" }} />

      <motion.div
        className="absolute bottom-28 left-4 md:left-16 max-w-lg"
        initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }}
      >
        <p className="text-red-500 text-xs font-bold tracking-widest uppercase mb-3">
          {movie.Type === "series" ? "Series" : "Film"} &bull; {movie.Year}
        </p>
        <h1 className="text-4xl md:text-6xl font-black text-white leading-tight mb-3">{movie.Title}</h1>
        <div className="flex items-center gap-3 mb-4 flex-wrap">
          <span className="text-green-400 font-bold text-sm">{movie.imdbRating}/10</span>
          <span className="border border-zinc-500 text-zinc-300 text-xs px-1.5 py-0.5 rounded">{movie.Rated}</span>
          <span className="text-zinc-300 text-sm">{movie.Runtime}</span>
          <span className="text-zinc-300 text-sm">{movie.Genre?.split(",")[0]}</span>
        </div>
        <p className="text-zinc-300 text-sm leading-relaxed mb-6 line-clamp-3">{movie.Plot}</p>
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate(`/watch/${movie.imdbID}`)}
            className="flex items-center gap-2 bg-white hover:bg-zinc-200 text-black font-bold px-7 py-2.5 rounded transition-colors text-base"
          >
            <Play size={20} className="fill-black" /> Play
          </button>
          <button
            onClick={() => openModal(movie)}
            className="flex items-center gap-2 bg-zinc-500/70 hover:bg-zinc-500/50 text-white font-bold px-7 py-2.5 rounded transition-colors text-base backdrop-blur-sm"
          >
            <Info size={20} /> More Info
          </button>
        </div>
      </motion.div>
    </div>
  );
};