import { motion } from "framer-motion";
import { ListVideo } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MovieCard } from "@/components/movie/MovieCard";
import { MovieModal } from "@/components/movie/MovieModal";
import { Spinner } from "@/components/ui/Spinner";
import { useWatchlist } from "@/hooks/useWatchlist";
import type { OmdbSearchResult } from "@/types/movie";

export const Watchlist = () => {
  const { watchlist, isLoading } = useWatchlist() as { watchlist: ReturnType<typeof useWatchlist>["watchlist"]; isLoading: boolean };
  const { watchlist: wl } = useWatchlist();

  const movies: OmdbSearchResult[] = wl.map((w) => ({
    imdbID: w.imdb_id, Title: w.title, Year: w.year, Type: w.type, Poster: w.poster,
  }));

  return (
    <div className="min-h-screen bg-[#141414] text-white">
      <Navbar />
      <div className="pt-24 px-4 md:px-16 pb-20">
        <h1 className="text-2xl font-black mb-8">My List</h1>
        {movies.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-32">
            <ListVideo size={72} className="text-zinc-700 mb-5" />
            <p className="text-zinc-400 text-xl font-semibold mb-2">Your list is empty</p>
            <p className="text-zinc-600 text-sm">Add titles you want to watch</p>
          </div>
        ) : (
          <motion.div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-6 gap-3"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            {movies.map((m) => <MovieCard key={m.imdbID} movie={m} />)}
          </motion.div>
        )}
      </div>
      <Footer />
      <MovieModal />
    </div>
  );
};