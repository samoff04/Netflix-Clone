import { useParams } from "react-router-dom";
import { VideoPlayer } from "@/components/movie/VideoPlayer";
import { useMovieDetail } from "@/hooks/useMovies";
import { Spinner } from "@/components/ui/Spinner";

export const Watch = () => {
  const { id } = useParams<{ id: string }>();
  const { data: movie, isLoading } = useMovieDetail(id!);

  if (isLoading) return <div className="min-h-screen bg-black flex items-center justify-center"><Spinner size="lg" /></div>;
  if (!movie || movie.Response === "False") return <div className="min-h-screen bg-black flex items-center justify-center text-zinc-400">Movie not found</div>;

  return <VideoPlayer movie={movie} />;
};