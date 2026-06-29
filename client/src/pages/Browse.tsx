import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/movie/HeroSection";
import { MovieRow } from "@/components/movie/MovieRow";
import { MovieModal } from "@/components/movie/MovieModal";
import { Spinner } from "@/components/ui/Spinner";
import { useHero, useCategories } from "@/hooks/useMovies";
import { useWatchlist } from "@/hooks/useWatchlist";
import { useContinue } from "@/hooks/useContinue";
import type { OmdbSearchResult } from "@/types/movie";

export const Browse = () => {
  const { data: hero, isLoading: heroLoading } = useHero();
  const { data: categories, isLoading: catsLoading } = useCategories();
  const { watchlist } = useWatchlist();
  const { continueList } = useContinue();

  if (heroLoading) return (
    <div className="min-h-screen bg-[#141414] flex items-center justify-center"><Spinner size="lg" /></div>
  );

  const continueMovies: OmdbSearchResult[] = continueList.map((c) => ({
    imdbID: c.imdb_id, Title: c.title, Year: c.year, Type: "movie", Poster: c.poster,
  }));

  const watchlistMovies: OmdbSearchResult[] = watchlist.map((w) => ({
    imdbID: w.imdb_id, Title: w.title, Year: w.year, Type: w.type, Poster: w.poster,
  }));

  return (
    <div className="min-h-screen bg-[#141414] text-white">
      <Navbar />
      {hero && <HeroSection movie={hero} />}
      <div className="-mt-20 relative z-10 pb-12">
        {continueMovies.length > 0 && <MovieRow title="Continue Watching" movies={continueMovies} />}
        {watchlistMovies.length > 0 && <MovieRow title="My List" movies={watchlistMovies} />}
        {catsLoading
          ? Array.from({ length: 3 }).map((_, i) => <MovieRow key={i} title="" movies={[]} isLoading />)
          : categories?.map((cat, i) => (
              <MovieRow key={cat.id} title={cat.title} movies={cat.movies} numbered={i === 0} />
            ))}
      </div>
      <Footer />
      <MovieModal />
    </div>
  );
};