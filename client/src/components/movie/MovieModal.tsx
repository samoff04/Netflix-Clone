import { useNavigate } from "react-router-dom";
import { Play, Plus, Check, Star, Clock, X } from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import { useUIStore } from "@/store/uiStore";
import { useWatchlist } from "@/hooks/useWatchlist";

export const MovieModal = () => {
  const { selectedMovie, isModalOpen, closeModal } = useUIStore();
  const { add, remove, isInList } = useWatchlist();
  const navigate = useNavigate();
  if (!selectedMovie) return null;
  const inList = isInList(selectedMovie.imdbID);
  const poster = selectedMovie.Poster !== "N/A" ? selectedMovie.Poster : "";

  return (
    <Modal isOpen={isModalOpen} onClose={closeModal}>
      <div className="relative h-64 overflow-hidden">
        {poster ? (
          <img src={poster} alt={selectedMovie.Title} className="w-full h-full object-cover object-top" />
        ) : (
          <div className="w-full h-full bg-zinc-800 flex items-center justify-center">
            <span className="text-zinc-500 text-lg">{selectedMovie.Title}</span>
          </div>
        )}
        <div className="absolute inset-0" style={{ background: "linear-gradient(to top, #141414 0%, transparent 60%)" }} />
        <div className="absolute bottom-5 left-5 right-10">
          <p className="text-red-500 text-xs font-bold tracking-widest uppercase mb-1">{selectedMovie.Year} &bull; {selectedMovie.Type}</p>
          <h2 className="text-2xl font-black text-white mb-3">{selectedMovie.Title}</h2>
          <div className="flex gap-2 flex-wrap">
            <button onClick={() => { closeModal(); navigate(`/watch/${selectedMovie.imdbID}`); }}
              className="flex items-center gap-1.5 bg-white text-black font-bold px-5 py-2 rounded text-sm hover:bg-zinc-200 transition-colors">
              <Play size={15} className="fill-black" /> Play
            </button>
            <button
              onClick={() => inList ? remove(selectedMovie.imdbID) : add({ imdbID: selectedMovie.imdbID, Title: selectedMovie.Title, Year: selectedMovie.Year, Type: selectedMovie.Type, Poster: selectedMovie.Poster })}
              className="flex items-center gap-1.5 bg-zinc-700/80 text-white font-bold px-5 py-2 rounded text-sm hover:bg-zinc-600/80 transition-colors">
              {inList ? <><Check size={15} /> In My List</> : <><Plus size={15} /> My List</>}
            </button>
          </div>
        </div>
      </div>
      <div className="p-5">
        <div className="flex items-center gap-4 mb-4 flex-wrap">
          <div className="flex items-center gap-1">
            <Star size={15} className="text-yellow-400 fill-yellow-400" />
            <span className="text-yellow-400 font-bold text-sm">{selectedMovie.imdbRating}</span>
          </div>
          <div className="flex items-center gap-1 text-zinc-300 text-sm">
            <Clock size={14} className="text-zinc-500" /> {selectedMovie.Runtime}
          </div>
          {selectedMovie.Rated !== "N/A" && (
            <span className="border border-zinc-600 text-zinc-300 text-xs px-1.5 py-0.5 rounded">{selectedMovie.Rated}</span>
          )}
        </div>
        {selectedMovie.Plot !== "N/A" && (
          <p className="text-zinc-300 text-sm leading-relaxed mb-4">{selectedMovie.Plot}</p>
        )}
        <div className="space-y-1.5 text-sm">
          {selectedMovie.Genre !== "N/A" && <p><span className="text-zinc-500">Genre: </span><span className="text-zinc-300">{selectedMovie.Genre}</span></p>}
          {selectedMovie.Actors !== "N/A" && <p><span className="text-zinc-500">Cast: </span><span className="text-zinc-300">{selectedMovie.Actors}</span></p>}
          {selectedMovie.Awards !== "N/A" && <p><span className="text-zinc-500">Awards: </span><span className="text-zinc-300">{selectedMovie.Awards}</span></p>}
        </div>
      </div>
    </Modal>
  );
};