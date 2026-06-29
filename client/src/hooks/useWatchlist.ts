import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { watchlistApi } from "@/lib/api";
import { useProfileStore } from "@/store/profileStore";
import type { OmdbSearchResult } from "@/types/movie";
import toast from "react-hot-toast";

export const useWatchlist = () => {
  const { activeProfile } = useProfileStore();
  const qc = useQueryClient();
  const pid = activeProfile?.id;

  const { data: watchlist = [] } = useQuery({
    queryKey: ["watchlist", pid],
    queryFn: () => watchlistApi.get(pid!),
    enabled: !!pid,
  });

  const add = useMutation({
    mutationFn: (m: OmdbSearchResult) => watchlistApi.add({
      profile_id: pid!,
      imdb_id: m.imdbID,
      title: m.Title,
      poster: m.Poster !== "N/A" ? m.Poster : "",
      year: m.Year,
      type: m.Type,
    }),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ["watchlist", pid] }); toast.success("Added to My List"); },
    onError: () => toast.error("Already in your list"),
  });

  const remove = useMutation({
    mutationFn: (imdbId: string) => watchlistApi.remove(imdbId, pid!),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ["watchlist", pid] }); toast.success("Removed from My List"); },
  });

  const isInList = (imdbId: string) => watchlist.some((w) => w.imdb_id === imdbId);

  return { watchlist, add: add.mutate, remove: remove.mutate, isInList };
};