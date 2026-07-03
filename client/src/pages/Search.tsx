import { useState, useCallback, useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Search as SearchIcon, X, Play, Plus, Check, ChevronDown } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { MovieModal } from "@/components/movie/MovieModal";
import { Spinner } from "@/components/ui/Spinner";
import { useSearch } from "@/hooks/useMovies";
import { useWatchlist } from "@/hooks/useWatchlist";
import { useUIStore } from "@/store/uiStore";
import { moviesApi } from "@/lib/api";
import type { OmdbSearchResult } from "@/types/movie";

const PLACEHOLDER = "https://via.placeholder.com/200x300/1a1a1a/555?text=N%2FA";

const SUGGESTIONS = [
  "Action", "Comedy", "Drama", "Horror", "Sci-Fi",
  "Thriller", "Romance", "Animation", "Crime", "Documentary",
];

function debounce<T extends (...args: unknown[]) => void>(fn: T, ms: number) {
  let t: ReturnType<typeof setTimeout>;
  return (...args: Parameters<T>) => {
    clearTimeout(t);
    t = setTimeout(() => fn(...args), ms);
  };
}

const SearchCard = ({ movie }: { movie: OmdbSearchResult }) => {
  const navigate = useNavigate();
  const { add, remove, isInList } = useWatchlist();
  const { openModal } = useUIStore();
  const inList = isInList(movie.imdbID);
  const poster = movie.Poster && movie.Poster !== "N/A" ? movie.Poster : PLACEHOLDER;

  const handleInfo = async () => {
    try {
      const detail = await moviesApi.getById(movie.imdbID);
      openModal(detail);
    } catch {}
  };

  return (
    <motion.div
      className="relative group cursor-pointer"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.2 }}
      layout
    >
      <div className="relative rounded-md overflow-hidden bg-zinc-900" style={{ aspectRatio: "2/3" }}>
        <img
          src={poster}
          alt={movie.Title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
          onError={(e) => { (e.target as HTMLImageElement).src = PLACEHOLDER; }}
        />

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/60 transition-all duration-300 flex flex-col justify-end p-3 opacity-0 group-hover:opacity-100">
          <p className="text-white text-xs font-bold leading-tight mb-2 line-clamp-2">{movie.Title}</p>
          <div className="flex items-center gap-2">
            <button
              onClick={() => navigate(`/watch/${movie.imdbID}`)}
              className="w-8 h-8 bg-white rounded-full flex items-center justify-center hover:bg-zinc-200 transition-colors flex-shrink-0"
            >
              <Play size={14} className="text-black fill-black ml-0.5" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                inList ? remove(movie.imdbID) : add(movie);
              }}
              className="w-8 h-8 border-2 border-zinc-400 rounded-full flex items-center justify-center hover:border-white transition-colors flex-shrink-0"
            >
              {inList
                ? <Check size={13} className="text-white" />
                : <Plus size={13} className="text-white" />
              }
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); handleInfo(); }}
              className="w-8 h-8 border-2 border-zinc-400 rounded-full flex items-center justify-center hover:border-white transition-colors flex-shrink-0 ml-auto"
            >
              <ChevronDown size={13} className="text-white" />
            </button>
          </div>
        </div>

        {/* Type badge */}
        {movie.Type === "series" && (
          <div className="absolute top-2 left-2 bg-red-600 text-white text-xs font-bold px-1.5 py-0.5 rounded-sm">
            SERIES
          </div>
        )}
      </div>

      {/* Title below card */}
      <div className="mt-2 px-0.5">
        <p className="text-zinc-300 text-xs font-medium truncate group-hover:text-white transition-colors">
          {movie.Title}
        </p>
        <p className="text-zinc-600 text-xs">{movie.Year}</p>
      </div>
    </motion.div>
  );
};

export const SearchPage = () => {
  const [searchParams] = useSearchParams();
  const initialQ = searchParams.get("q") ?? "";
  const [input, setInput] = useState(initialQ);
  const [query, setQuery] = useState(initialQ);
  const [page, setPage] = useState(1);
  const { data, isLoading, isFetching } = useSearch(query, page);

  const debouncedSet = useCallback(
    debounce((v: string) => { setQuery(v as string); setPage(1); }, 400),
    []
  );

  const onChange = (v: string) => {
    setInput(v);
    debouncedSet(v);
  };

  useEffect(() => {
    if (initialQ) { setInput(initialQ); setQuery(initialQ); }
  }, [initialQ]);

  const loading = isLoading || isFetching;

  return (
    <div className="min-h-screen bg-[#141414] text-white">
      <Navbar />

      <div className="pt-20 px-4 md:px-14 pb-20">

        {/* Search input — full width, prominent */}
        <div className="relative mb-8">
          <SearchIcon
            size={22}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400"
          />
          <input
            autoFocus
            type="text"
            value={input}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Search for a title, person, genre..."
            className="w-full pl-12 pr-12 py-4 bg-zinc-800/80 border border-zinc-700 rounded text-white placeholder-zinc-500 focus:outline-none focus:border-zinc-400 text-base transition-colors"
          />
          {input && (
            <button
              onClick={() => onChange("")}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white transition-colors"
            >
              <X size={20} />
            </button>
          )}
        </div>

        {/* Empty state — genre suggestions */}
        {!input && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <p className="text-zinc-400 text-sm mb-5">Popular searches</p>
            <div className="flex flex-wrap gap-2">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  onClick={() => onChange(s)}
                  className="px-5 py-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white rounded-full text-sm transition-colors border border-zinc-700 hover:border-zinc-500"
                >
                  {s}
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {/* Loading */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-24 gap-4">
            <Spinner size="lg" />
            <p className="text-zinc-500 text-sm">Searching...</p>
          </div>
        )}

        {/* No results */}
        {!loading && query.length > 2 && (!data?.Search || data.Search.length === 0) && (
          <motion.div
            className="flex flex-col items-center justify-center py-28 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <SearchIcon size={64} className="text-zinc-700 mb-5" />
            <p className="text-white text-2xl font-bold mb-2">
              Your search for "{query}" did not have any matches.
            </p>
            <p className="text-zinc-500 text-sm mt-1">Suggestions:</p>
            <ul className="text-zinc-500 text-sm mt-2 space-y-1">
              <li>Try different keywords</li>
              <li>Looking for a movie or TV show?</li>
              <li>Try using a movie, TV show title, an actor or director</li>
            </ul>
          </motion.div>
        )}

        {/* Results */}
        <AnimatePresence mode="wait">
          {!loading && data?.Search && data.Search.length > 0 && (
            <motion.div
              key={query + page}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <div className="flex items-center justify-between mb-5">
                <p className="text-zinc-400 text-sm">
                  <span className="text-white font-semibold">{data.totalResults}</span> results for{" "}
                  <span className="text-white font-semibold">"{query}"</span>
                </p>
              </div>

              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-7 gap-3 md:gap-4">
                {data.Search.map((movie) => (
                  <SearchCard key={movie.imdbID} movie={movie} />
                ))}
              </div>

              {/* Load more */}
              {Number(data.totalResults) > page * 10 && (
                <div className="flex justify-center mt-10">
                  <button
                    onClick={() => setPage(page + 1)}
                    className="flex items-center gap-2 border border-zinc-600 hover:border-white text-zinc-300 hover:text-white px-8 py-2.5 rounded transition-colors text-sm"
                  >
                    Load More
                  </button>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <MovieModal />
    </div>
  );
};