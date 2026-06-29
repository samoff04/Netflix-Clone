import { useRef } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { MovieCard } from "./MovieCard";
import type { OmdbSearchResult } from "@/types/movie";

interface Props {
  title: string;
  movies: OmdbSearchResult[];
  isLoading?: boolean;
  numbered?: boolean;
}

export const MovieRow = ({ title, movies, isLoading, numbered }: Props) => {
  const ref = useRef<HTMLDivElement>(null);
  const scroll = (dir: "l" | "r") => {
    ref.current?.scrollBy({ left: dir === "l" ? -ref.current.clientWidth * 0.7 : ref.current.clientWidth * 0.7, behavior: "smooth" });
  };

  if (isLoading) return (
    <div className="mb-10 px-4 md:px-16">
      <div className="h-5 w-40 bg-zinc-800 rounded animate-pulse mb-4" />
      <div className="flex gap-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="flex-shrink-0 rounded-md bg-zinc-800 animate-pulse" style={{ width: "clamp(140px,15vw,200px)", aspectRatio: "2/3" }} />
        ))}
      </div>
    </div>
  );

  if (!movies.length) return null;

  return (
    <motion.div className="mb-10 group/row" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4 }}>
      <h2 className="text-white text-base md:text-lg font-bold mb-3 px-4 md:px-16">{title}</h2>
      <div className="relative">
        <button onClick={() => scroll("l")}
          className="absolute left-0 top-0 bottom-4 z-10 w-10 md:w-14 bg-gradient-to-r from-black/80 to-transparent flex items-center justify-center opacity-0 group-hover/row:opacity-100 transition-opacity">
          <ChevronLeft size={28} className="text-white" />
        </button>
        <div ref={ref} className="flex gap-2 md:gap-3 overflow-x-auto px-4 md:px-16 pb-4"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}>
          {movies.map((m, i) => <MovieCard key={m.imdbID} movie={m} index={numbered ? i : undefined} />)}
        </div>
        <button onClick={() => scroll("r")}
          className="absolute right-0 top-0 bottom-4 z-10 w-10 md:w-14 bg-gradient-to-l from-black/80 to-transparent flex items-center justify-center opacity-0 group-hover/row:opacity-100 transition-opacity">
          <ChevronRight size={28} className="text-white" />
        </button>
      </div>
    </motion.div>
  );
};