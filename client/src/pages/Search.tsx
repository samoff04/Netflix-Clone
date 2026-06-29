import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import { Search as SearchIcon, X } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { MovieCard } from "@/components/movie/MovieCard";
import { MovieModal } from "@/components/movie/MovieModal";
import { Spinner } from "@/components/ui/Spinner";
import { useSearch } from "@/hooks/useMovies";

const debounce = <T extends (...args: unknown[]) => void>(fn: T, ms: number) => {
  let t: ReturnType<typeof setTimeout>;
  return (...args: Parameters<T>) => { clearTimeout(t); t = setTimeout(() => fn(...args), ms); };
};

export const SearchPage = () => {
  const [input, setInput] = useState("");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const { data, isLoading } = useSearch(query, page);

  const debouncedSet = useCallback(debounce((v: string) => { setQuery(v); setPage(1); }, 400), []);

  const onChange = (v: string) => { setInput(v); debouncedSet(v); };

  return (
    <div className="min-h-screen bg-[#141414] text-white">
      <Navbar />
      <div className="pt-24 px-4 md:px-16 pb-20">
        <div className="relative max-w-2xl mx-auto mb-10">
          <SearchIcon size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400" />
          <input autoFocus type="text" value={input} onChange={(e) => onChange(e.target.value)}
            placeholder="Titles, people, genres"
            className="w-full pl-12 pr-12 py-4 bg-zinc-800 border border-zinc-700 rounded-xl text-white placeholder-zinc-500 focus:outline-none focus:border-zinc-500 text-base" />
          {input && (
            <button onClick={() => onChange("")} className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white transition-colors">
              <X size={20} />
            </button>
          )}
        </div>
        {isLoading && <div className="flex justify-center py-16"><Spinner size="lg" /></div>}
        {!isLoading && query.length > 2 && !data?.Search?.length && (
          <div className="text-center py-20">
            <p className="text-zinc-400 text-xl">No results for "{query}"</p>
          </div>
        )}
        {data?.Search && (
          <>
            <p className="text-zinc-400 text-sm mb-5">{data.totalResults} results for "{query}"</p>
            <motion.div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-6 gap-3"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              {data.Search.map((m) => <MovieCard key={m.imdbID} movie={m} />)}
            </motion.div>
            {Number(data.totalResults) > (page * 10) && (
              <div className="flex justify-center mt-8">
                <button onClick={() => setPage(page + 1)}
                  className="border border-zinc-600 hover:border-white text-zinc-300 hover:text-white px-8 py-2.5 rounded transition-colors text-sm">
                  Load More
                </button>
              </div>
            )}
          </>
        )}
        {!input && (
          <div className="text-center py-20">
            <SearchIcon size={60} className="text-zinc-700 mx-auto mb-4" />
            <p className="text-zinc-500 text-lg">Search for movies, shows, and more</p>
          </div>
        )}
      </div>
      <MovieModal />
    </div>
  );
};